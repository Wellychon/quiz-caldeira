export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="h-8 w-32 bg-neutral-800 rounded-lg animate-pulse" />
        <div className="h-4 w-64 bg-neutral-800 rounded animate-pulse" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="card overflow-hidden">
            <div className="aspect-video bg-neutral-800 animate-pulse" />
            <div className="p-4 space-y-3">
              <div className="h-3 w-16 bg-neutral-800 rounded animate-pulse" />
              <div className="h-5 w-3/4 bg-neutral-800 rounded animate-pulse" />
              <div className="h-3 w-full bg-neutral-800 rounded animate-pulse" />
              <div className="h-10 w-full bg-neutral-800 rounded-full animate-pulse mt-auto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
