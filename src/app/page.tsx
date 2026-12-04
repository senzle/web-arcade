import { Suspense } from "react";
import { supabase } from "@/lib/supabase";

type Game = {
  id: number | string;
  slug: string;
  title: string;
  description?: string | null;
  thumbnail_url?: string | null;
  game_url?: string | null;
};

async function GamesGrid() {
  let gameList: Game[] = [];

  try {
    const { data, error } = await supabase
      .from("games")
      .select("*")
      .order("id", { ascending: true });

    if (!error && data) {
      gameList = data as Game[];
    }
  } catch {
    gameList = [];
  }

  if (gameList.length === 0) {
    return <p className="text-zinc-400">No games available right now.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {gameList.map((game) => (
        <a
          key={game.id}
          href={game.game_url || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-lg border border-zinc-800 bg-zinc-900 p-4 hover:border-zinc-600 transition"
        >
          {game.thumbnail_url && (
            <img
              src={game.thumbnail_url}
              alt={game.title}
              className="w-full h-40 object-cover rounded mb-3"
            />
          )}
          <h2 className="text-lg font-semibold">{game.title}</h2>
          {game.description && (
            <p className="text-sm text-zinc-400 mt-1">
              {game.description}
            </p>
          )}
        </a>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Web Arcade</h1>
        <Suspense fallback={<p className="text-zinc-400">Loading games...</p>}>
          <GamesGrid />
        </Suspense>
      </div>
    </main>
  );
}