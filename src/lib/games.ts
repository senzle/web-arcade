import { cacheLife, cacheTag } from "next/cache";
import { supabase } from "@/lib/supabase";

export type Game = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  category_slug: string;
  thumb_url: string | null;
};

export async function getGames(): Promise<Game[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("games");

  const { data, error } = await supabase
    .from("games")
    .select("id, slug, title, description, category_slug, thumb_url")
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(`Failed to load games: ${error.message}`);
  }

  return (data ?? []) as Game[];
}
