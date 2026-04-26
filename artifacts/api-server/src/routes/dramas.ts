import { Router, type IRouter } from "express";
import { firestore } from "../firebase";
import {
  GetDramaParams,
  GetDramaResponse,
  GetFeaturedDramasResponse,
  GetTrendingDramasResponse,
  GetRecommendedDramasResponse,
  ListDramasQueryParams,
  ListDramasResponse,
  ListGenresResponse,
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
  isFeatured?: boolean;
  trendingRank?: number | null;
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

router.get("/dramas/featured", async (_req, res) => {
  const snap = await firestore.collection("dramas").get();
  const items = snap.docs
    .map((d) => d.data() as DramaDoc)
    .filter((d) => d.isFeatured)
    .sort((a, b) => b.viewCount - a.viewCount)
    .slice(0, 8);

  const data = GetFeaturedDramasResponse.parse(items.map(toDramaDTO));
  res.json(data);
});

router.get("/dramas/trending", async (_req, res) => {
  const snap = await firestore.collection("dramas").get();
  const items = snap.docs
    .map((d) => d.data() as DramaDoc)
    .filter((d) => d.trendingRank != null && d.trendingRank > 0)
    .sort((a, b) => (a.trendingRank ?? 0) - (b.trendingRank ?? 0))
    .slice(0, 10)
    .map((d) => ({ ...toDramaDTO(d), rank: d.trendingRank ?? 0 }));

  const data = GetTrendingDramasResponse.parse(items);
  res.json(data);
});

router.get("/dramas/recommendations", async (_req, res) => {
  const snap = await firestore
    .collection("dramas")
    .orderBy("rating", "desc")
    .limit(12)
    .get();

  const data = GetRecommendedDramasResponse.parse(
    snap.docs.map((d) => toDramaDTO(d.data() as DramaDoc)),
  );
  res.json(data);
});

router.get("/dramas", async (req, res) => {
  const params = ListDramasQueryParams.parse(req.query);

  const snap = await firestore.collection("dramas").get();
  let items = snap.docs.map((d) => d.data() as DramaDoc);

  if (params.genre) items = items.filter((d) => d.genre === params.genre);
  if (params.q) {
    const needle = params.q.toLowerCase();
    items = items.filter((d) => d.title.toLowerCase().includes(needle));
  }
  items.sort((a, b) => b.viewCount - a.viewCount);

  const data = ListDramasResponse.parse(items.map(toDramaDTO));
  res.json(data);
});

router.get("/dramas/:dramaId", async (req, res) => {
  const { dramaId } = GetDramaParams.parse(req.params);

  const dramaSnap = await firestore.doc(`dramas/${dramaId}`).get();
  if (!dramaSnap.exists) {
    res.status(404).json({ message: "Drama not found" });
    return;
  }
  const drama = dramaSnap.data() as DramaDoc;

  const epSnap = await firestore
    .collection(`dramas/${dramaId}/episodes`)
    .orderBy("episodeNumber", "asc")
    .get();
  const episodes = epSnap.docs.map((d) => d.data() as EpisodeDoc);

  const favSnap = await firestore.doc(`favorites/${dramaId}`).get();

  const detail = {
    ...toDramaDTO(drama),
    episodes: episodes.map(toEpisodeDTO),
    isFavorite: favSnap.exists,
  };

  const data = GetDramaResponse.parse(detail);
  res.json(data);
});

router.get("/genres", async (_req, res) => {
  const snap = await firestore.collection("dramas").get();
  const counts = new Map<string, number>();
  for (const d of snap.docs) {
    const drama = d.data() as DramaDoc;
    counts.set(drama.genre, (counts.get(drama.genre) ?? 0) + 1);
  }

  const items = Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  const data = ListGenresResponse.parse(items);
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

function toEpisodeDTO(e: EpisodeDoc) {
  return {
    id: e.id,
    dramaId: e.dramaId,
    episodeNumber: e.episodeNumber,
    title: e.title,
    durationSeconds: e.durationSeconds,
    thumbnail: e.thumbnail,
    videoUrl: e.videoUrl,
    isLocked: e.isLocked && !e.isUnlocked,
    unlockCost: e.unlockCost,
  };
}

export default router;
