export default function Loading() {
  return (
    <div className="space-y-5 max-w-lg mx-auto">
      <div className="space-y-2">
        <div className="flex justify-between">
          <div className="h-4 w-32 bg-neutral-800 rounded animate-pulse" />
          <div className="h-4 w-20 bg-neutral-800 rounded-full animate-pulse" />
        </div>
        <div className="h-1.5 bg-neutral-800 rounded-full" />
      </div>
      <div className="card p-5 space-y-4">
        <div className="h-5 w-full bg-neutral-800 rounded animate-pulse" />
        <div className="h-4 w-4/5 bg-neutral-800 rounded animate-pulse" />
        <div className="space-y-2.5 pt-1">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-12 w-full bg-neutral-800 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}
