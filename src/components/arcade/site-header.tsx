import Link from "next/link";
import type { Category } from "@/lib/categories";
import { CategoryPills } from "./category-pills";
import { PlayIcon, SearchIcon } from "./icons";

type SiteHeaderProps = {
  query: string;
  onQueryChange: (query: string) => void;
  categories: readonly Category[];
  activeCategory: string | null;
  onCategoryChange: (slug: string | null) => void;
};

export function SiteHeader({
  query,
  onQueryChange,
  categories,
  activeCategory,
  onCategoryChange,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 rounded-md text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center rounded-md bg-accent text-accent-foreground"
            >
              <PlayIcon className="size-4" />
            </span>
            <span className="text-lg font-bold tracking-tight">Web Arcade</span>
          </Link>

          <div className="relative w-full max-w-xs">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              aria-label="Search games"
              placeholder="Search games"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              className="w-full rounded-full border border-border bg-surface py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
          </div>
        </div>

        <CategoryPills
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={onCategoryChange}
        />
      </div>
    </header>
  );
}
