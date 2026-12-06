export interface Game {
  id?: string | number;
  slug: string;
  title: string;
  description?: string;
  category?: string;
  thumbnail?: string;
  url?: string;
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
