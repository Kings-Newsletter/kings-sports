type Options = { revalidate?: number | false; tags?: string[] };
type Value = { expires: number; promise: Promise<unknown> };
const values = new Map<string, Value>();
const MAX_ENTRIES = 300;

export function unstable_cache<Args extends unknown[], Result>(fn: (...args: Args) => Promise<Result>, keys: string[] = [], options: Options = {}) {
  const ttl = options.revalidate === false ? Infinity : Math.max(0, options.revalidate ?? 0) * 1000;
  return (...args: Args): Promise<Result> => {
    const key = JSON.stringify([keys, args]);
    const cached = values.get(key);
    if (cached && cached.expires > Date.now()) {
      // Reinsere no fim do Map (aproximação LRU): entradas usadas ficam, as antigas saem.
      values.delete(key);
      values.set(key, cached);
      return cached.promise as Promise<Result>;
    }
    const promise = fn(...args);
    values.set(key, { expires: Date.now() + ttl, promise });
    promise.catch(() => { if (values.get(key)?.promise === promise) values.delete(key); });
    // Teto de entradas: evita que o cache cresça sem limite até o heap estourar.
    while (values.size > MAX_ENTRIES) {
      const oldest = values.keys().next().value;
      if (oldest === undefined) break;
      values.delete(oldest);
    }
    return promise;
  };
}