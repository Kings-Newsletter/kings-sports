type Entry = { expires: number; body: string; status: number; statusText: string; headers: [string, string][] };
const entries = new Map<string, Entry>();

export async function fetchCached(url: string, init: RequestInit = {}, ttlSeconds = 0): Promise<Response> {
  const key = `${url}|${JSON.stringify(init.headers ?? {})}`;
  const cached = entries.get(key);
  if (cached && cached.expires > Date.now()) return new Response(cached.body, { status: cached.status, statusText: cached.statusText, headers: cached.headers });
  const response = await fetch(url, init);
  if (response.ok && ttlSeconds > 0) {
    entries.set(key, { expires: Date.now() + ttlSeconds * 1000, body: await response.clone().text(), status: response.status, statusText: response.statusText, headers: [...response.headers.entries()] });
  }
  return response;
}
