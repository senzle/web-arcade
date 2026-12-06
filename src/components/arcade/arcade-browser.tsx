"use client";

import { useMemo, useState } from "react";
import { CATEGORIES } from "@/lib/categories";
import type { Game } from "@/lib/games";
import { AdBanner } from "./ad-banner";
import { GameGrid } from "./game-grid";
import { SiteHeader } from "./site-header";

type ArcadeBrowserProps = {
  games: Game[];
};

export function ArcadeBrowser({ games }: ArcadeBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const visibleGames = useMemo(
    () => filterGames(games, query, category),
    [games, query, category],
  );

  const resetFilters = () => {
    setQuery("");
    setCategory(null);
  };

  return (
    <>
      <SiteHeader
        query={query}
        onQueryChange={setQuery}
        categories={CATEGORIES}
        activeCategory={category}
        onCategoryChange={setCategory}
      />
      <main className="flex-1">
        <AdBanner />
        <section
          aria-labelledby="games-heading"
          className="mx-auto max-w-6xl px-4 pb-12"
        >
          <div className="flex items-end justify-between gap-4 py-6">
            <h1
              id="games-heading"
              className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Play free games
            </h1>
            <p aria-live="polite" className="text-sm text-muted-foreground">
              {visibleGames.length} of {games.length} games
            </p>
          </div>
          <GameGrid
            games={visibleGames}
            totalCount={games.length}
            onResetFilters={resetFilters}
          />
        </section>
      </main>
    </>
  );
}

function filterGames(
  games: Game[],
  query: string,
  category: string | null,
): Game[] {
  const needle = query.trim().toLowerCase();

  return games.filter((game) => {
    if (category !== null && game.category_slug !== category) return false;
    if (needle === "") return true;

    return (
      game.title.toLowerCase().includes(needle) ||
      (game.description ?? "").toLowerCase().includes(needle)
    );
  });
}
