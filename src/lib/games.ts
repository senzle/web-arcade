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

export async function getGames(): Promise<Game[]> {
  try {
    const feedUrl = process.env.GAME_FEED_URL;
    if (!feedUrl || !feedUrl.startsWith("http")) {
      return [];
    }

    const res = await fetch(feedUrl, { cache: "no-store" });
    if (!res.ok) {
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? (data as Game[]) : [];
  } catch {
    return [];
  }
}
