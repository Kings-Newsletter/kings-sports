type Options = { revalidate?: number | false; tags?: string[] };
const values = new Map<string, { expires: number; promise: Promise<unknown> }>();

export function unstable_cache<Args extends unknown[], Result>(fn: (...args: Args) => Promise<Result>, keys: string[] = [], options: Options = {}) {
  const ttl = options.revalidate === false ? Infinity : Math.max(0, options.revalidate ?? 0) * 1000;
  return (...args: Args): Promise<Result> => {
    const key = JSON.stringify([keys, args]);
    const cached = values.get(key);
    if (cached && cached.expires > Date.now()) return cached.promise as Promise<Result>;
    const promise = fn(...args);
    values.set(key, { expires: Date.now() + ttl, promise });
    promise.catch(() => { if (values.get(key)?.promise === promise) values.delete(key); });
    return promise;
  };
}
