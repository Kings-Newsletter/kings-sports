type Entry = { expires: number; body: string; status: number; statusText: string; headers: [string, string][] };
const entries = new Map<string, Entry>();
const MAX_ENTRIES = 150;
const MAX_BODY = 512 * 1024;

function prune() {
  if (entries.size <= MAX_ENTRIES) return;
  const now = Date.now();
  for (const [key, entry] of entries) {
    if (entry.expires <= now) entries.delete(key);
  }
  while (entries.size > MAX_ENTRIES) {
    let oldestKey: string | undefined;
    let oldestExpires = Infinity;
    for (const [key, entry] of entries) {
      if (entry.expires < oldestExpires) {
        oldestExpires = entry.expires;
        oldestKey = key;
      }
    }
    if (oldestKey === undefined) break;
    entries.delete(oldestKey);
  }
}

export async function fetchCached(url: string, init: RequestInit = {}, ttlSeconds = 0): Promise<Response> {
  const key = `${url}|${JSON.stringify(init.headers ?? {})}`;
  const cached = entries.get(key);
  if (cached && cached.expires > Date.now()) return new Response(cached.body, { status: cached.status, statusText: cached.statusText, headers: cached.headers });
  const response = await fetch(url, init);
  if (response.ok && ttlSeconds > 0) {
    const body = await response.clone().text();
    if (body.length <= MAX_BODY) {
      entries.set(key, { expires: Date.now() + ttlSeconds * 1000, body, status: response.status, statusText: response.statusText, headers: [...response.headers.entries()] });
      prune();
    }
  }
  return response;
}