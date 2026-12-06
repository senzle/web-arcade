import { supabase } from "@/lib/supabase";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://game.senzle.com";

  const { data: games } = await supabase.from("games").select("slug");

  const gameUrls = (games || []).map((game) => ({
    url: `${baseUrl}/game/${game.slug}`,
    lastModified: new Date(),
  }));

  return [{ url: baseUrl, lastModified: new Date() }, ...gameUrls];
}
