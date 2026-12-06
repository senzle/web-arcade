import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import { getCategoryLabel } from "@/lib/categories";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data: game } = await supabase
    .from("games")
    .select("title, description, thumb_url")
    .eq("slug", slug)
    .single();

  if (!game) return { title: "Game Not Found" };

  return {
    title: `Play ${game.title} Online Free | Web Arcade`,
    description: game.description || `Play ${game.title} online free.`,
    openGraph: {
      title: `Play ${game.title} Online Free`,
      description: game.description || `Play ${game.title} online free.`,
      images: game.thumb_url ? [game.thumb_url] : [],
    },
  };
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: game } = await supabase
    .from("games")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!game || !game.game_url) notFound();

  const categoryLabel = getCategoryLabel(game.category_slug);

  return (
    <main className="max-w-6xl mx-auto px-4 py-6 text-white">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold">{game.title}</h1>
        <span className="px-3 py-1 bg-indigo-600 rounded-full text-sm capitalize">
          {categoryLabel}
        </span>
      </div>

      <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden border border-gray-800 shadow-lg">
        <iframe
          src={game.game_url}
          title={game.title}
          className="w-full h-full border-0"
          allow="fullscreen; autoplay; gamepad"
          loading="lazy"
        />
      </div>

      <div className="my-6 w-full h-[90px] bg-gray-900/50 border border-gray-800 rounded-lg flex items-center justify-center text-gray-500 text-sm">
        Advertisement Space (728x90)
      </div>

      <section className="grid md:grid-cols-2 gap-6 bg-gray-900 p-6 rounded-xl border border-gray-800">
        <div>
          <h2 className="text-xl font-semibold mb-2">About {game.title}</h2>
          <p className="text-gray-300 leading-relaxed">
            {game.description || `Play ${game.title} directly in your browser.`}
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-2">How to Play</h2>
          <p className="text-gray-300 leading-relaxed">
            Use your keyboard or mouse/touch controls to play {game.title} in the frame above.
          </p>
        </div>
      </section>
    </main>
  );
}
