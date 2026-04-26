import { Router, type IRouter } from "express";
import { firestore } from "../firebase";
import {
  GetEpisodeParams,
  GetEpisodeResponse,
  UnlockEpisodeParams,
  UnlockEpisodeResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

type DramaDoc = {
  id: number;
  title: string;
  synopsis: string;
  coverImage: string;
  bannerImage: string;
  genre: string;
  tags?: string[];
  totalEpisodes: number;
  rating: number;
  viewCount: number;
  year: number;
  isCompleted: boolean;
};

type EpisodeDoc = {
  id: number;
  dramaId: number;
  episodeNumber: number;
  title: string;
  durationSeconds: number;
  thumbnail: string;
  videoUrl: string;
  isLocked: boolean;
  isUnlocked: boolean;
  unlockCost: number;
};

router.get("/dramas/:dramaId/episodes/:episodeNumber", async (req, res) => {
  const { dramaId, episodeNumber } = GetEpisodeParams.parse(req.params);

  const dramaSnap = await firestore.doc(`dramas/${dramaId}`).get();
  if (!dramaSnap.exists) {
    res.status(404).json({ message: "Drama not found" });
    return;
  }
  const dr = dramaSnap.data() as DramaDoc;

  const epSnap = await firestore
    .doc(`dramas/${dramaId}/episodes/${episodeNumber}`)
    .get();
  if (!epSnap.exists) {
    res.status(404).json({ message: "Episode not found" });
    return;
  }
  const ep = epSnap.data() as EpisodeDoc;

  const allSnap = await firestore
    .collection(`dramas/${dramaId}/episodes`)
    .orderBy("episodeNumber", "asc")
    .get();
  const epNumbers = allSnap.docs.map(
    (d) => (d.data() as EpisodeDoc).episodeNumber,
  );
  const idx = epNumbers.indexOf(episodeNumber);
  const prevEp = idx > 0 ? epNumbers[idx - 1]! : null;
  const nextEp =
    idx >= 0 && idx < epNumbers.length - 1 ? epNumbers[idx + 1]! : null;

  const data = GetEpisodeResponse.parse({
    drama: {
      id: dr.id,
      title: dr.title,
      synopsis: dr.synopsis,
      coverImage: dr.coverImage,
      bannerImage: dr.bannerImage,
      genre: dr.genre,
      tags: dr.tags ?? [],
      totalEpisodes: dr.totalEpisodes,
      rating: dr.rating,
      viewCount: dr.viewCount,
      year: dr.year,
      isCompleted: dr.isCompleted,
    },
    episode: {
      id: ep.id,
      dramaId: ep.dramaId,
      episodeNumber: ep.episodeNumber,
      title: ep.title,
      durationSeconds: ep.durationSeconds,
      thumbnail: ep.thumbnail,
      videoUrl: ep.videoUrl,
      isLocked: ep.isLocked && !ep.isUnlocked,
      unlockCost: ep.unlockCost,
    },
    prevEpisodeNumber: prevEp,
    nextEpisodeNumber: nextEp,
  });
  res.json(data);
});

router.post("/episodes/:episodeId/unlock", async (req, res) => {
  const { episodeId } = UnlockEpisodeParams.parse(req.params);

  const indexSnap = await firestore.doc(`episodesIndex/${episodeId}`).get();
  if (!indexSnap.exists) {
    res.status(404).json({ message: "Episode not found" });
    return;
  }
  const { dramaId, episodeNumber } = indexSnap.data() as {
    dramaId: number;
    episodeNumber: number;
  };
  const epRef = firestore.doc(`dramas/${dramaId}/episodes/${episodeNumber}`);

  const viewerRef = firestore.doc("viewer/me");

  const result = await firestore.runTransaction(async (tx) => {
    const epSnap = await tx.get(epRef);
    const viewerSnap = await tx.get(viewerRef);

    if (!viewerSnap.exists) {
      return { status: 500, body: { message: "Viewer not initialized" } };
    }
    const ep = epSnap.data() as EpisodeDoc;
    const viewer = viewerSnap.data() as {
      name: string;
      avatar: string;
      coins: number;
    };

    if (ep.isUnlocked || !ep.isLocked) {
      return {
        status: 200,
        body: {
          success: true,
          remainingCoins: viewer.coins,
          message: "Episode is already unlocked",
        },
      };
    }
    if (viewer.coins < ep.unlockCost) {
      return {
        status: 402,
        body: {
          success: false,
          remainingCoins: viewer.coins,
          message: `Not enough coins. Need ${ep.unlockCost - viewer.coins} more.`,
        },
      };
    }

    const newCoins = viewer.coins - ep.unlockCost;
    tx.update(viewerRef, { coins: newCoins });
    tx.update(epRef, { isUnlocked: true });

    return {
      status: 200,
      body: {
        success: true,
        remainingCoins: newCoins,
        message: "Episode unlocked",
      },
    };
  });

  if (result.status === 200) {
    const data = UnlockEpisodeResponse.parse(result.body);
    res.json(data);
  } else if (result.status === 402) {
    const data = UnlockEpisodeResponse.parse(result.body);
    res.status(402).json(data);
  } else {
    res.status(result.status).json(result.body);
  }
});

export default router;
