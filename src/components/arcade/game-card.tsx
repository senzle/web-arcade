import Image from "next/image";
import Link from "next/link";
import { getCategoryLabel } from "@/lib/categories";
import type { Game } from "@/lib/games";
import { PlayIcon } from "./icons";

type GameCardProps = {
  game: Game;
};

export function GameCard({ game }: GameCardProps) {
  const isLocalThumb = game.thumb_url?.startsWith("/") ?? false;

  return (
    <li>
      <Link
        href={`/game/${game.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <div className="relative aspect-[4/3] bg-background">
          {game.thumb_url && (
            <Image
              src={game.thumb_url}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              // Remote thumbnails are not listed in remotePatterns, so they bypass optimization.
              unoptimized={!isLocalThumb}
              className="object-cover"
            />
          )}
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <span className="grid size-14 place-items-center rounded-full bg-accent text-accent-foreground shadow-lg">
              <PlayIcon className="size-6" />
            </span>
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-2 p-4">
          <span className="w-fit rounded-full border border-border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {getCategoryLabel(game.category_slug)}{getCategoryLabel(game.category_slug ?? "")}
          </span>
          <h2 className="text-base font-semibold text-foreground">
            {game.title}
          </h2>
        </div>
      </Link>
    </li>
  );
}
