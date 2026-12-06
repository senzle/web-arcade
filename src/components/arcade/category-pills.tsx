import type { Category } from "@/lib/categories";

type CategoryPillsProps = {
  categories: readonly Category[];
  activeCategory: string | null;
  onCategoryChange: (slug: string | null) => void;
};

export function CategoryPills({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryPillsProps) {
  return (
    <nav aria-label="Game categories" className="overflow-x-auto">
      <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
        {categories.map(({ label, slug }) => {
          const isActive = slug === activeCategory;
          return (
            <li key={label}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => onCategoryChange(slug)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-surface text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
