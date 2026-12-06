export default function Loading() {
  return (
    <div role="status" aria-busy="true" className="flex flex-col gap-6">
      <span className="sr-only">Carregando estudantes…</span>
      <div className="h-8 w-32 animate-pulse rounded-control bg-panel" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => <div key={index} className="h-36 animate-pulse rounded-card border border-line bg-panel" />)}
      </div>
    </div>
  );
}
