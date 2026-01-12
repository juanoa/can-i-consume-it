import { CACHE_VERSION, CACHE_TTL_MS } from '../shared/constants';
import { getCache, setCache } from '../shared/storage';
import type { AnalysisResult, CacheEntry } from '../shared/types';

function normalizeKey(key: string): string {
  if (key.match(/^\d{10,13}$/)) {
    return `isbn:${key}`;
  }
  return `title:${key.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
}

export async function getCachedResult(key: string): Promise<AnalysisResult | null> {
  const cacheKey = normalizeKey(key);
  const cache = await getCache();

  const entry = cache[cacheKey] as CacheEntry | undefined;
  if (!entry) return null;

  if (entry.version !== CACHE_VERSION) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) return null;

  return entry.result;
}

export async function cacheResult(key: string, result: AnalysisResult): Promise<void> {
  const cacheKey = normalizeKey(key);
  const cache = await getCache();

  cache[cacheKey] = {
    result,
    timestamp: Date.now(),
    version: CACHE_VERSION,
  };

  await setCache(cache);
}

export function getCacheKey(isbn: string | null, title: string): string {
  return isbn || title;
}
