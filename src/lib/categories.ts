export type Category = {
  label: string;
  slug: string | null;
};

export const CATEGORIES: readonly Category[] = [
  { label: "All", slug: null },
  { label: "Arcade", slug: "arcade" },
  { label: "Puzzle", slug: "puzzle" },
  { label: "Action", slug: "action" },
  { label: "Racing", slug: "racing" },
  { label: "Sports", slug: "sports" },
  { label: "Casual", slug: "casual" },
];

export function getCategoryLabel(slug: string): string {
  const match = CATEGORIES.find((category) => category.slug === slug);
  if (match) return match.label;
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}
