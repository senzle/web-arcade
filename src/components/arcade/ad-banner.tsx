export function AdBanner() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-6">
      <aside
        aria-label="Advertisement"
        className="mx-auto flex h-[50px] w-full max-w-[728px] items-center justify-center rounded-md border border-dashed border-border bg-surface sm:h-[90px]"
      >
        <span className="text-xs uppercase tracking-widest text-muted-foreground">
          Advertisement
        </span>
      </aside>
    </div>
  );
}
