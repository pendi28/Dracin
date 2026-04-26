import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

function loadCredentials() {
  const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!json) {
    throw new Error(
      "FIREBASE_SERVICE_ACCOUNT_JSON env var must be set with the contents of your Firebase service account key (download from Firebase Console > Project Settings > Service Accounts > Generate New Private Key).",
    );
  }
  return JSON.parse(json);
}

if (getApps().length === 0) {
  initializeApp({ credential: cert(loadCredentials()) });
}

const db = getFirestore();

const SAMPLE_VIDEOS = [
  "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4",
  "https://test-videos.co.uk/vids/jellyfish/mp4/h264/360/Jellyfish_360_10s_1MB.mp4",
  "https://download.samplelib.com/mp4/sample-30s.mp4",
  "https://download.samplelib.com/mp4/sample-20s.mp4",
  "https://download.samplelib.com/mp4/sample-15s.mp4",
  "https://download.samplelib.com/mp4/sample-10s.mp4",
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://download.samplelib.com/mp4/sample-5s.mp4",
];

type DramaSeed = {
  title: string;
  synopsis: string;
  genre: string;
  tags: string[];
  totalEpisodes: number;
  rating: number;
  viewCount: number;
  year: number;
  isCompleted: boolean;
  isFeatured: boolean;
  trendingRank: number | null;
  coverImage: string;
  bannerImage: string;
};

const COVER_PLACEHOLDER =
  "https://images.unsplash.com/photo-1489599735188-1f7ade2bb1cb?w=600&h=900&fit=crop";
const BANNER_PLACEHOLDER =
  "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1600&h=900&fit=crop";

const dramas: DramaSeed[] = [
  {
    title: "The CEO's Hidden Bride",
    synopsis:
      "Forced into a contract marriage with the city's coldest billionaire, Lily discovers her new husband is hiding a secret that could destroy them both.",
    genre: "Romance",
    tags: ["CEO", "Contract Marriage", "Slow Burn"],
    totalEpisodes: 12,
    rating: 4.8,
    viewCount: 2_840_000,
    year: 2025,
    isCompleted: true,
    isFeatured: true,
    trendingRank: 1,
    coverImage: COVER_PLACEHOLDER,
    bannerImage: BANNER_PLACEHOLDER,
  },
  {
    title: "Revenge in Silk",
    synopsis:
      "After being betrayed at the altar, fashion mogul Ava returns three years later with a new face, a new empire, and a thirst for revenge.",
    genre: "Drama",
    tags: ["Revenge", "Glamour", "Twist"],
    totalEpisodes: 10,
    rating: 4.7,
    viewCount: 1_950_000,
    year: 2025,
    isCompleted: true,
    isFeatured: true,
    trendingRank: 2,
    coverImage: COVER_PLACEHOLDER,
    bannerImage: BANNER_PLACEHOLDER,
  },
  {
    title: "The Alpha's Forbidden Mate",
    synopsis:
      "When pack outsider Mira's wolf claims the rival Alpha as her mate, two dynasties collide in a story of forbidden love and ancient betrayal.",
    genre: "Supernatural",
    tags: ["Werewolf", "Forbidden Love", "Fantasy"],
    totalEpisodes: 14,
    rating: 4.9,
    viewCount: 3_120_000,
    year: 2025,
    isCompleted: false,
    isFeatured: true,
    trendingRank: 3,
    coverImage: COVER_PLACEHOLDER,
    bannerImage: BANNER_PLACEHOLDER,
  },
  {
    title: "My Husband's Secret Twin",
    synopsis:
      "On her wedding night, Sara discovers her perfect husband has an identical twin — and one of them wants her dead.",
    genre: "Thriller",
    tags: ["Mystery", "Marriage", "Identity"],
    totalEpisodes: 11,
    rating: 4.6,
    viewCount: 1_640_000,
    year: 2024,
    isCompleted: true,
    isFeatured: true,
    trendingRank: 4,
    coverImage: COVER_PLACEHOLDER,
    bannerImage: BANNER_PLACEHOLDER,
  },
  {
    title: "Reborn as the Tycoon's Wife",
    synopsis:
      "Murdered by her sister, Nora wakes up ten years in the past with one mission: marry the man she once rejected and rewrite her fate.",
    genre: "Romance",
    tags: ["Reincarnation", "Second Chance", "Wealthy"],
    totalEpisodes: 13,
    rating: 4.8,
    viewCount: 2_310_000,
    year: 2025,
    isCompleted: false,
    isFeatured: true,
    trendingRank: 5,
    coverImage: COVER_PLACEHOLDER,
    bannerImage: BANNER_PLACEHOLDER,
  },
  {
    title: "The Billionaire Next Door",
    synopsis:
      "Single mom Hannah's new neighbor is grumpy, mysterious, and terrible with kids. He's also the world's most reclusive billionaire.",
    genre: "Romance",
    tags: ["Single Mom", "Grumpy x Sunshine", "Wholesome"],
    totalEpisodes: 9,
    rating: 4.5,
    viewCount: 980_000,
    year: 2024,
    isCompleted: true,
    isFeatured: false,
    trendingRank: 6,
    coverImage: COVER_PLACEHOLDER,
    bannerImage: BANNER_PLACEHOLDER,
  },
  {
    title: "Heir to the Shadow Throne",
    synopsis:
      "Raised in obscurity, a quiet barista discovers he's the lost heir to a global crime dynasty — and assassins are already at his door.",
    genre: "Thriller",
    tags: ["Hidden Identity", "Mafia", "Action"],
    totalEpisodes: 12,
    rating: 4.7,
    viewCount: 1_420_000,
    year: 2025,
    isCompleted: false,
    isFeatured: false,
    trendingRank: 7,
    coverImage: COVER_PLACEHOLDER,
    bannerImage: BANNER_PLACEHOLDER,
  },
  {
    title: "Whispers in the Old Manor",
    synopsis:
      "A young heiress inherits an ancestral home with locked rooms, family portraits that watch you, and a ghost who knows her name.",
    genre: "Supernatural",
    tags: ["Ghost", "Mystery", "Gothic"],
    totalEpisodes: 10,
    rating: 4.6,
    viewCount: 870_000,
    year: 2024,
    isCompleted: true,
    isFeatured: false,
    trendingRank: 8,
    coverImage: COVER_PLACEHOLDER,
    bannerImage: BANNER_PLACEHOLDER,
  },
  {
    title: "Love at Midnight Espresso",
    synopsis:
      "Two rival baristas. One late-night shift. A love story brewed at exactly the wrong time.",
    genre: "Romance",
    tags: ["Enemies to Lovers", "Slice of Life"],
    totalEpisodes: 8,
    rating: 4.4,
    viewCount: 720_000,
    year: 2025,
    isCompleted: true,
    isFeatured: false,
    trendingRank: 9,
    coverImage: COVER_PLACEHOLDER,
    bannerImage: BANNER_PLACEHOLDER,
  },
  {
    title: "The Lost Princess Returns",
    synopsis:
      "Twenty years after vanishing, a runaway princess walks back into her kingdom — with no memory and a dangerous secret.",
    genre: "Drama",
    tags: ["Royalty", "Amnesia", "Family"],
    totalEpisodes: 12,
    rating: 4.7,
    viewCount: 1_180_000,
    year: 2025,
    isCompleted: false,
    isFeatured: false,
    trendingRank: 10,
    coverImage: COVER_PLACEHOLDER,
    bannerImage: BANNER_PLACEHOLDER,
  },
  {
    title: "Family Empire",
    synopsis:
      "Three sisters fight for control of their father's collapsing empire — and discover the real enemy is sitting at the dinner table.",
    genre: "Drama",
    tags: ["Family", "Business", "Betrayal"],
    totalEpisodes: 11,
    rating: 4.5,
    viewCount: 690_000,
    year: 2024,
    isCompleted: true,
    isFeatured: false,
    trendingRank: null,
    coverImage: COVER_PLACEHOLDER,
    bannerImage: BANNER_PLACEHOLDER,
  },
  {
    title: "After Hours with the Doctor",
    synopsis:
      "ER nurse Mia hates the new chief surgeon. Then a blackout traps them together for one unforgettable night.",
    genre: "Romance",
    tags: ["Workplace", "One Night", "Chemistry"],
    totalEpisodes: 9,
    rating: 4.6,
    viewCount: 850_000,
    year: 2025,
    isCompleted: true,
    isFeatured: false,
    trendingRank: null,
    coverImage: COVER_PLACEHOLDER,
    bannerImage: BANNER_PLACEHOLDER,
  },
];

async function clearCollection(path: string) {
  const snap = await db.collection(path).get();
  if (snap.empty) return;
  const batch = db.batch();
  for (const doc of snap.docs) batch.delete(doc.ref);
  await batch.commit();
}

async function clearSubcollections(parentPath: string, subName: string) {
  const parents = await db.collection(parentPath).get();
  for (const p of parents.docs) {
    const subs = await p.ref.collection(subName).get();
    if (subs.empty) continue;
    const batch = db.batch();
    for (const s of subs.docs) batch.delete(s.ref);
    await batch.commit();
  }
}

async function seed() {
  console.log("Clearing existing Firestore data...");
  await clearSubcollections("dramas", "episodes");
  await clearCollection("dramas");
  await clearCollection("favorites");
  await clearCollection("watchProgress");
  await clearCollection("episodesIndex");
  await db.doc("viewer/me").delete().catch(() => {});

  console.log("Seeding viewer profile...");
  await db.doc("viewer/me").set({
    name: "Maya",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    coins: 250,
  });

  console.log(`Seeding ${dramas.length} dramas + episodes...`);
  let globalEpisodeId = 1;
  for (let i = 0; i < dramas.length; i++) {
    const dramaId = i + 1;
    const d = dramas[i]!;
    await db.doc(`dramas/${dramaId}`).set({
      id: dramaId,
      title: d.title,
      synopsis: d.synopsis,
      coverImage: d.coverImage,
      bannerImage: d.bannerImage,
      genre: d.genre,
      tags: d.tags,
      totalEpisodes: d.totalEpisodes,
      rating: d.rating,
      viewCount: d.viewCount,
      year: d.year,
      isCompleted: d.isCompleted,
      isFeatured: d.isFeatured,
      trendingRank: d.trendingRank,
    });

    for (let n = 1; n <= d.totalEpisodes; n++) {
      const episodeId = globalEpisodeId++;
      const isLocked = n > 3;
      await db.doc(`dramas/${dramaId}/episodes/${n}`).set({
        id: episodeId,
        dramaId,
        episodeNumber: n,
        title: `Episode ${n}`,
        durationSeconds: 60 + ((n * 17) % 90),
        thumbnail: d.coverImage,
        videoUrl: SAMPLE_VIDEOS[(dramaId + n) % SAMPLE_VIDEOS.length]!,
        isLocked,
        isUnlocked: false,
        unlockCost: isLocked ? 20 : 0,
      });
      await db.doc(`episodesIndex/${episodeId}`).set({
        dramaId,
        episodeNumber: n,
      });
    }
  }

  console.log("Seeding watch progress (Continue Watching)...");
  const progress = [
    { dramaId: 1, episodeNumber: 4, progressPercent: 35 },
    { dramaId: 3, episodeNumber: 2, progressPercent: 78 },
    { dramaId: 5, episodeNumber: 6, progressPercent: 12 },
  ];
  const now = Date.now();
  for (let i = 0; i < progress.length; i++) {
    const p = progress[i]!;
    await db.doc(`watchProgress/${p.dramaId}`).set({
      dramaId: p.dramaId,
      episodeNumber: p.episodeNumber,
      progressPercent: p.progressPercent,
      watchedAt: new Date(now - i * 3600_000),
    });
  }

  console.log("Seeding favorites...");
  const favs = [2, 3, 5, 7];
  for (let i = 0; i < favs.length; i++) {
    const dramaId = favs[i]!;
    await db.doc(`favorites/${dramaId}`).set({
      dramaId,
      createdAt: new Date(now - i * 7200_000),
    });
  }

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
