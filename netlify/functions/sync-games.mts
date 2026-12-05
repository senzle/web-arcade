import type { Config } from "@netlify/functions";
import { createClient } from "@supabase/supabase-js";

const SAMPLE_GAMES = [
  {
    external_id: "sample-2048",
    slug: "2048-classic",
    title: "2048 Classic",
    description: "Tiles merge karke 2048 banayein.",
    how_to_play: "Arrow keys ya swipe se tiles move karein.",
    category_slug: "puzzle",
    tags: ["puzzle", "numbers"],
    thumb_url: "https://placehold.co/400x300/1e293b/ffffff?text=2048",
    game_url: "https://play2048.co/",
    width: 500,
    height: 600,
  },
  {
    external_id: "sample-hextris",
    slug: "hextris-arcade",
    title: "Hextris Arcade",
    description: "Fast color-matching arcade game.",
    how_to_play: "Left aur Right arrow keys se hexagon rotate karein.",
    category_slug: "arcade",
    tags: ["arcade", "reflex"],
    thumb_url: "https://placehold.co/400x300/0f172a/38bdf8?text=Hextris",
    game_url: "https://hextris.io/",
    width: 800,
    height: 600,
  },
];

export default async function handler() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return new Response("Missing Supabase environment variables", { status: 500 });
  }

  // Use only the project base URL; supabase-js appends /rest/v1 itself.
  const supabase = createClient(new URL(supabaseUrl).origin, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabase
    .from("games")
    .upsert(SAMPLE_GAMES, { onConflict: "external_id" })
    .select("id, external_id, title");

  if (error) {
    return new Response(`Upsert failed: ${error.message}`, { status: 500 });
  }

  return new Response(
    JSON.stringify({ synced: data?.length ?? 0, games: data }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

export const config: Config = {
  schedule: "30 0 * * *",
};