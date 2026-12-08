import type { LanguageCode } from '../types/gita';

const memoryCache = new Map<string, string>();
const STORAGE_KEY = 'gitaverse_live_translations_v1';

function loadStorageCache(): Record<string, string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function saveToStorageCache(key: string, value: string): void {
  try {
    const current = loadStorageCache();
    const keys = Object.keys(current);
    // Keep cache bounded to ~400 entries to stay light in localStorage
    if (keys.length > 400) {
      for (const oldKey of keys.slice(0, 100)) {
        delete current[oldKey];
      }
    }
    current[key] = value;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // ignore storage quota errors
  }
}

export async function translateFromEnglish(
  text: string,
  targetLang: LanguageCode,
  cacheId: string
): Promise<string> {
  if (!text.trim() || targetLang === 'en' || targetLang === 'sa') return text;

  const fullKey = `${targetLang}:${cacheId}`;
  if (memoryCache.has(fullKey)) return memoryCache.get(fullKey)!;

  const stored = loadStorageCache();
  if (stored[fullKey]) {
    memoryCache.set(fullKey, stored[fullKey]);
    return stored[fullKey];
  }

  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
    targetLang
  )}&dt=t&q=${encodeURIComponent(text)}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Translation request failed (${res.status})`);
  }
  const data = (await res.json()) as Array<Array<[string]>>;
  const translated = (data?.[0] || [])
    .map((segment) => segment?.[0] || '')
    .join('')
    .trim();

  if (!translated) {
    throw new Error('Empty translation response');
  }

  memoryCache.set(fullKey, translated);
  saveToStorageCache(fullKey, translated);
  return translated;
}
