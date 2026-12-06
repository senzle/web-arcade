import type { Game } from "@/lib/games";
import { GameCard } from "./game-card";

type GameGridProps = {
  games: Game[];
  totalCount: number;
  onResetFilters: () => void;
};

export function GameGrid({ games, totalCount, onResetFilters }: GameGridProps) {
  if (totalCount === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border bg-surface px-6 py-12 text-center text-muted-foreground">
        No games are published yet. Check back soon.
      </p>
    );
  }

  if (games.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-border bg-surface px-6 py-12 text-center">
        <p className="text-muted-foreground">No games match your filters.</p>
        <button
          type="button"
          onClick={onResetFilters}
          className="rounded-full border border-accent px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Show all games
        </button>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </ul>
  );
}
