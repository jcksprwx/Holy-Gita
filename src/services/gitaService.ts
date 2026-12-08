import type { ChapterMeta, SearchIndexEntry, VerseData } from '../types/gita';

let chaptersMetaCache: ChapterMeta[] | null = null;
const chapterVersesCache = new Map<number, VerseData[]>();
let searchIndexCache: SearchIndexEntry[] | null = null;

export async function fetchChaptersMeta(): Promise<ChapterMeta[]> {
  if (chaptersMetaCache) return chaptersMetaCache;
  const res = await fetch('/data/chapters-meta.json');
  if (!res.ok) throw new Error('Failed to load chapter metadata');
  chaptersMetaCache = (await res.json()) as ChapterMeta[];
  return chaptersMetaCache;
}

export async function fetchChapterVerses(chapterNumber: number): Promise<VerseData[]> {
  if (chapterVersesCache.has(chapterNumber)) {
    return chapterVersesCache.get(chapterNumber)!;
  }
  const res = await fetch(`/data/chapters/${chapterNumber}.json`);
  if (!res.ok) throw new Error(`Failed to load chapter ${chapterNumber}`);
  const data = (await res.json()) as VerseData[];
  chapterVersesCache.set(chapterNumber, data);
  return data;
}

export async function fetchVerse(chapterNumber: number, verseNumber: number): Promise<VerseData | null> {
  const verses = await fetchChapterVerses(chapterNumber);
  return verses.find((v) => v.verse_number === verseNumber) ?? null;
}

export async function fetchSearchIndex(): Promise<SearchIndexEntry[]> {
  if (searchIndexCache) return searchIndexCache;
  const res = await fetch('/data/search-index.json');
  if (!res.ok) throw new Error('Failed to load search index');
  searchIndexCache = (await res.json()) as SearchIndexEntry[];
  return searchIndexCache;
}

export async function cacheChapterForOffline(chapterNumber: number): Promise<boolean> {
  try {
    await fetchChapterVerses(chapterNumber);
    if ('caches' in window) {
      const cache = await caches.open('gitaverse-chapters-v1');
      await cache.add(`/data/chapters/${chapterNumber}.json`);
    }
    return true;
  } catch {
    return false;
  }
}

export async function isChapterCachedOffline(chapterNumber: number): Promise<boolean> {
  if (!('caches' in window)) return false;
  try {
    const cache = await caches.open('gitaverse-chapters-v1');
    const match = await cache.match(`/data/chapters/${chapterNumber}.json`);
    return Boolean(match);
  } catch {
    return false;
  }
}
