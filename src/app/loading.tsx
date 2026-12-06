export default function Loading() {
  return (
    <>
      <div aria-hidden="true" className="h-[104px] border-b border-border bg-background" />
      <main className="flex-1" aria-busy="true" aria-label="Loading games">
        <div className="mx-auto w-full max-w-6xl px-4 pt-6">
          <div className="mx-auto h-[50px] w-full max-w-[728px] rounded-md border border-dashed border-border bg-surface sm:h-[90px]" />
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-12">
          <div className="h-[92px]" />
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <li
                key={index}
                className="aspect-[4/3] animate-pulse rounded-xl border border-border bg-surface motion-reduce:animate-none"
              />
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
