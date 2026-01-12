import { API_KEY_STORAGE_KEY, CACHE_STORAGE_KEY } from './constants';
import type { CacheEntry } from './types';

export async function getApiKey(): Promise<string | null> {
  const result = await chrome.storage.sync.get(API_KEY_STORAGE_KEY);
  return result[API_KEY_STORAGE_KEY] || null;
}

export async function setApiKey(apiKey: string): Promise<void> {
  await chrome.storage.sync.set({ [API_KEY_STORAGE_KEY]: apiKey });
}

export async function getCache(): Promise<Record<string, CacheEntry>> {
  const result = await chrome.storage.local.get(CACHE_STORAGE_KEY);
  return result[CACHE_STORAGE_KEY] || {};
}

export async function setCache(cache: Record<string, CacheEntry>): Promise<void> {
  await chrome.storage.local.set({ [CACHE_STORAGE_KEY]: cache });
}

export async function clearCache(): Promise<void> {
  await chrome.storage.local.remove(CACHE_STORAGE_KEY);
}

export async function getCacheCount(): Promise<number> {
  const cache = await getCache();
  return Object.keys(cache).length;
}
