export default function Loading() {
  return (
    <div className="space-y-5">
      <div className="h-8 w-32 bg-neutral-800 rounded-lg animate-pulse" />
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-9 w-20 bg-neutral-800 rounded-full animate-pulse" />
        ))}
      </div>
      <div className="card overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 px-4 py-3 border-b border-neutral-800 last:border-0">
            <div className="w-8 h-6 bg-neutral-800 rounded animate-pulse" />
            <div className="flex-1 h-4 bg-neutral-800 rounded animate-pulse" />
            <div className="w-16 h-7 bg-neutral-800 rounded-full animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
