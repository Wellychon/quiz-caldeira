export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="h-8 w-40 bg-neutral-800 rounded-lg animate-pulse" />
      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="card p-4 h-20 animate-pulse" />
        ))}
      </div>
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card p-4 h-28 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
