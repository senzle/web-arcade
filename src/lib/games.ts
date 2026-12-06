export interface Game {
  id?: string | number;
  slug: string;
  title: string;
  description?: string | null;
  category?: string | null;
  category_slug?: string | null;
  thumb_url?: string | null;
  thumbnail?: string | null;
  thumbnail_url?: string | null;
  game_url?: string | null;
  url?: string | null;
  plays?: number | null;
  featured?: boolean | null;
  [key: string]: unknown;
}

const FALLBACK_GAMES: Game[] = [
  {
    id: 1,
    slug: "hextris-arcade",
    title: "Hextris Arcade",
    description: "Fast-paced hexagon puzzle arcade game.",
    category: "Arcade",
    category_slug: "arcade",
    thumb_url: "https://placehold.co/600x400/1e293b/ffffff?text=Hextris+Arcade",
    game_url: "https://hextris.github.io/hextris/",
    plays: 1240,
    featured: true,
  },
  {
    id: 2,
    slug: "2048-classic",
    title: "2048 Classic",
    description: "Slide and merge tiles to reach 2048.",
    category: "Puzzle",
    category_slug: "puzzle",
    thumb_url: "https://placehold.co/600x400/1e293b/ffffff?text=2048+Classic",
    game_url: "https://play2048.co/",
    plays: 980,
    featured: true,
  },
  {
    id: 3,
    slug: "stack-tower",
    title: "Stack Tower",
    description: "Time your drops and build the tallest tower.",
    category: "Casual",
    category_slug: "casual",
    thumb_url: "https://placehold.co/600x400/1e293b/ffffff?text=Stack+Tower",
    game_url: "https://iamkun.github.io/tower_game/",
    plays: 760,
    featured: false,
  },
];

function normalizeGames(raw: unknown): Game[] {
  const list = Array.isArray(raw)
    ? raw
    : raw && typeof raw === "object" && Array.isArray((raw as { games?: unknown }).games)
      ? (raw as { games: unknown[] }).games
      : [];

  return list
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
    .map((item, idx) => {
      const title = String(item.title ?? item.name ?? `Game ${idx + 1}`);
      const slug = String(
        item.slug ??
          title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "")
      );
      const rawCategory = String(item.category ?? item.category_slug ?? "arcade");
      const categorySlug = String(
        item.category_slug ??
          rawCategory
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "")
      );
      const thumb =
        (typeof item.thumb_url === "string" && item.thumb_url) ||
        (typeof item.thumbnail_url === "string" && item.thumbnail_url) ||
        (typeof item.thumbnail === "string" && item.thumbnail) ||
        `https://placehold.co/600x400/1e293b/ffffff?text=${encodeURIComponent(title)}`;

      return {
        ...item,
        id: (item.id as string | number | undefined) ?? idx + 1,
        slug,
        title,
        description:
          typeof item.description === "string"
            ? item.description
            : `Play ${title} online for free.`,
        category: rawCategory,
        category_slug: categorySlug,
        thumb_url: thumb,
        game_url:
          (typeof item.game_url === "string" && item.game_url) ||
          (typeof item.url === "string" && item.url) ||
          "",
        plays: typeof item.plays === "number" ? item.plays : 0,
        featured: Boolean(item.featured),
      };
    });
}

export async function getGames(): Promise<Game[]> {
  try {
    const feedUrl = process.env.GAME_FEED_URL;
    if (feedUrl && feedUrl.startsWith("http")) {
      const res = await fetch(feedUrl, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const parsed = normalizeGames(data);
        if (parsed.length > 0) {
          return parsed;
        }
      }
    }
  } catch {
    // Fallback below ensures live arcade stays populated
  }

  return FALLBACK_GAMES;
}
