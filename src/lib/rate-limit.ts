// Sliding-window in-memory rate limiter.
// Works within a single warm Lambda instance. For multi-instance production
// environments, replace with @upstash/ratelimit + Redis.

type Entry = { count: number; resetsAt: number };
const store = new Map<string, Entry>();

export function checkRateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now >= entry.resetsAt) {
    store.set(key, { count: 1, resetsAt: now + windowMs });
    return true;
  }
  if (entry.count >= max) return false;
  entry.count++;
  return true;
}
