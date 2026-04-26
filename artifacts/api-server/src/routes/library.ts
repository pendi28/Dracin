import { Router, type IRouter } from "express";
import { firestore } from "../firebase";
import {
  AddFavoriteParams,
  AddFavoriteResponse,
  GetContinueWatchingResponse,
  GetFavoritesResponse,
  GetMeResponse,
  RemoveFavoriteParams,
  RemoveFavoriteResponse,
  UpdateProgressBody,
  UpdateProgressResponse,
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

type ProgressDoc = {
  dramaId: number;
  episodeNumber: number;
  progressPercent: number;
  watchedAt: FirebaseFirestore.Timestamp;
};

type ViewerDoc = {
  name: string;
  avatar: string;
  coins: number;
};

router.get("/library/continue-watching", async (_req, res) => {
  const snap = await firestore
    .collection("watchProgress")
    .orderBy("watchedAt", "desc")
    .limit(10)
    .get();

  const items: Array<{
    drama: ReturnType<typeof toDramaDTO>;
    episodeNumber: number;
    progressPercent: number;
    watchedAt: string;
  }> = [];

  for (const d of snap.docs) {
    const progress = d.data() as ProgressDoc;
    const dramaSnap = await firestore.doc(`dramas/${progress.dramaId}`).get();
    if (!dramaSnap.exists) continue;
    items.push({
      drama: toDramaDTO(dramaSnap.data() as DramaDoc),
      episodeNumber: progress.episodeNumber,
      progressPercent: progress.progressPercent,
      watchedAt: progress.watchedAt.toDate().toISOString(),
    });
  }

  const data = GetContinueWatchingResponse.parse(items);
  res.json(data);
});

router.get("/library/favorites", async (_req, res) => {
  const snap = await firestore
    .collection("favorites")
    .orderBy("createdAt", "desc")
    .get();

  const items: Array<ReturnType<typeof toDramaDTO>> = [];
  for (const d of snap.docs) {
    const dramaId = d.id;
    const dramaSnap = await firestore.doc(`dramas/${dramaId}`).get();
    if (!dramaSnap.exists) continue;
    items.push(toDramaDTO(dramaSnap.data() as DramaDoc));
  }

  const data = GetFavoritesResponse.parse(items);
  res.json(data);
});

router.post("/library/favorites/:dramaId", async (req, res) => {
  const { dramaId } = AddFavoriteParams.parse(req.params);

  const dramaSnap = await firestore.doc(`dramas/${dramaId}`).get();
  if (!dramaSnap.exists) {
    res.status(404).json({ message: "Drama not found" });
    return;
  }

  await firestore
    .doc(`favorites/${dramaId}`)
    .set({ dramaId, createdAt: new Date() });

  const data = AddFavoriteResponse.parse({ isFavorite: true });
  res.json(data);
});

router.delete("/library/favorites/:dramaId", async (req, res) => {
  const { dramaId } = RemoveFavoriteParams.parse(req.params);

  await firestore.doc(`favorites/${dramaId}`).delete();

  const data = RemoveFavoriteResponse.parse({ isFavorite: false });
  res.json(data);
});

router.post("/library/progress", async (req, res) => {
  const body = UpdateProgressBody.parse(req.body);

  await firestore.doc(`watchProgress/${body.dramaId}`).set({
    dramaId: body.dramaId,
    episodeNumber: body.episodeNumber,
    progressPercent: body.progressPercent,
    watchedAt: new Date(),
  });

  const data = UpdateProgressResponse.parse({ ok: true });
  res.json(data);
});

router.get("/me", async (_req, res) => {
  const viewerSnap = await firestore.doc("viewer/me").get();
  if (!viewerSnap.exists) {
    res.status(500).json({ message: "Viewer not initialized" });
    return;
  }
  const v = viewerSnap.data() as ViewerDoc;

  const watchedAgg = await firestore.collection("watchProgress").count().get();
  const favAgg = await firestore.collection("favorites").count().get();

  const data = GetMeResponse.parse({
    name: v.name,
    avatar: v.avatar,
    coins: v.coins,
    watchedCount: watchedAgg.data().count,
    favoriteCount: favAgg.data().count,
  });
  res.json(data);
});

function toDramaDTO(d: DramaDoc) {
  return {
    id: d.id,
    title: d.title,
    synopsis: d.synopsis,
    coverImage: d.coverImage,
    bannerImage: d.bannerImage,
    genre: d.genre,
    tags: d.tags ?? [],
    totalEpisodes: d.totalEpisodes,
    rating: d.rating,
    viewCount: d.viewCount,
    year: d.year,
    isCompleted: d.isCompleted,
  };
}

export default router;
