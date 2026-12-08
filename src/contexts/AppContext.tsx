import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { BookmarkItem, LanguageCode, ReadingProgress } from '../types/gita';
import { getLanguageConfig } from '../data/languages';
import { getUIStrings, type UIStrings } from '../data/uiStrings';

type Theme = 'light' | 'dark';
export type ReadingFontSize = 'sm' | 'md' | 'lg';

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  fontSize: ReadingFontSize;
  setFontSize: (size: ReadingFontSize) => void;
  uiLanguage: LanguageCode;
  setUiLanguage: (lang: LanguageCode) => void;
  translationLanguage: LanguageCode;
  setTranslationLanguage: (lang: LanguageCode) => void;
  explanationLanguage: LanguageCode;
  setExplanationLanguage: (lang: LanguageCode) => void;
  ui: UIStrings;
  isRTL: boolean;

  bookmarks: BookmarkItem[];
  toggleBookmark: (chapter: number, verse: number) => void;
  toggleFavorite: (chapter: number, verse: number) => void;
  isBookmarked: (verseId: string) => boolean;
  isFavorite: (verseId: string) => boolean;

  notes: Record<string, string>;
  saveNote: (verseId: string, note: string) => void;

  progress: ReadingProgress;
  markVerseRead: (chapter: number, verse: number) => void;

  searchHistory: string[];
  addSearchHistory: (query: string) => void;
  clearSearchHistory: () => void;

  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isLangModalOpen: boolean;
  setIsLangModalOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEYS = {
  theme: 'gitaverse_theme',
  fontSize: 'gitaverse_font_size',
  uiLang: 'gitaverse_ui_lang',
  transLang: 'gitaverse_trans_lang',
  expLang: 'gitaverse_exp_lang',
  bookmarks: 'gitaverse_bookmarks',
  notes: 'gitaverse_notes',
  progress: 'gitaverse_progress',
  searchHistory: 'gitaverse_search_history',
};

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme) as Theme | null;
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [fontSize, setFontSizeState] = useState<ReadingFontSize>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.fontSize) as ReadingFontSize | null;
    return saved === 'sm' || saved === 'lg' ? saved : 'md';
  });

  const [uiLanguage, setUiLanguageState] = useState<LanguageCode>(
    () => (localStorage.getItem(STORAGE_KEYS.uiLang) as LanguageCode) || 'en'
  );
  const [translationLanguage, setTranslationLanguageState] = useState<LanguageCode>(
    () => (localStorage.getItem(STORAGE_KEYS.transLang) as LanguageCode) || 'en'
  );
  const [explanationLanguage, setExplanationLanguageState] = useState<LanguageCode>(
    () => (localStorage.getItem(STORAGE_KEYS.expLang) as LanguageCode) || 'en'
  );

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() =>
    readJSON<BookmarkItem[]>(STORAGE_KEYS.bookmarks, [])
  );
  const [notes, setNotes] = useState<Record<string, string>>(() =>
    readJSON<Record<string, string>>(STORAGE_KEYS.notes, {})
  );
  const [progress, setProgress] = useState<ReadingProgress>(() =>
    readJSON<ReadingProgress>(STORAGE_KEYS.progress, {
      lastRead: null,
      readVerses: [],
      recentVerses: [],
    })
  );
  const [searchHistory, setSearchHistory] = useState<string[]>(() =>
    readJSON<string[]>(STORAGE_KEYS.searchHistory, [])
  );

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);

  const langConfig = getLanguageConfig(uiLanguage);
  const isRTL = langConfig.dir === 'rtl';

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = uiLanguage;
  }, [isRTL, uiLanguage]);

  // Global keyboard shortcut Cmd/Ctrl + K for search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const setFontSize = useCallback((size: ReadingFontSize) => {
    setFontSizeState(size);
    localStorage.setItem(STORAGE_KEYS.fontSize, size);
  }, []);

  const setUiLanguage = useCallback((lang: LanguageCode) => {
    setUiLanguageState(lang);
    localStorage.setItem(STORAGE_KEYS.uiLang, lang);
  }, []);

  const setTranslationLanguage = useCallback((lang: LanguageCode) => {
    setTranslationLanguageState(lang);
    localStorage.setItem(STORAGE_KEYS.transLang, lang);
  }, []);

  const setExplanationLanguage = useCallback((lang: LanguageCode) => {
    setExplanationLanguageState(lang);
    localStorage.setItem(STORAGE_KEYS.expLang, lang);
  }, []);

  const toggleBookmark = useCallback((chapter: number, verse: number) => {
    const verseId = `BG${chapter}.${verse}`;
    setBookmarks((prev) => {
      const exists = prev.find((b) => b.verseId === verseId);
      const next = exists
        ? prev.filter((b) => b.verseId !== verseId)
        : [{ verseId, chapter, verse, addedAt: new Date().toISOString(), isFavorite: false }, ...prev];
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(next));
      return next;
    });
  }, []);

  const toggleFavorite = useCallback((chapter: number, verse: number) => {
    const verseId = `BG${chapter}.${verse}`;
    setBookmarks((prev) => {
      const exists = prev.find((b) => b.verseId === verseId);
      const next = exists
        ? prev.map((b) => (b.verseId === verseId ? { ...b, isFavorite: !b.isFavorite } : b))
        : [{ verseId, chapter, verse, addedAt: new Date().toISOString(), isFavorite: true }, ...prev];
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(next));
      return next;
    });
  }, []);

  const isBookmarked = useCallback(
    (verseId: string) => bookmarks.some((b) => b.verseId === verseId),
    [bookmarks]
  );

  const isFavorite = useCallback(
    (verseId: string) => bookmarks.some((b) => b.verseId === verseId && b.isFavorite),
    [bookmarks]
  );

  const saveNote = useCallback((verseId: string, note: string) => {
    setNotes((prev) => {
      const next = { ...prev };
      if (note.trim() === '') delete next[verseId];
      else next[verseId] = note;
      localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(next));
      return next;
    });
  }, []);

  const markVerseRead = useCallback((chapter: number, verse: number) => {
    const verseId = `BG${chapter}.${verse}`;
    const now = new Date().toISOString();
    setProgress((prev) => {
      const readSet = new Set(prev.readVerses);
      readSet.add(verseId);
      const filteredRecent = prev.recentVerses.filter((r) => r.verseId !== verseId);
      const next: ReadingProgress = {
        lastRead: { chapter, verse, timestamp: now },
        readVerses: Array.from(readSet),
        recentVerses: [{ verseId, chapter, verse, timestamp: now }, ...filteredRecent].slice(0, 20),
      };
      localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(next));
      return next;
    });
  }, []);

  const addSearchHistory = useCallback((query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearchHistory((prev) => {
      const next = [trimmed, ...prev.filter((q) => q !== trimmed)].slice(0, 8);
      localStorage.setItem(STORAGE_KEYS.searchHistory, JSON.stringify(next));
      return next;
    });
  }, []);

  const clearSearchHistory = useCallback(() => {
    setSearchHistory([]);
    localStorage.removeItem(STORAGE_KEYS.searchHistory);
  }, []);

  const ui = getUIStrings(uiLanguage);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        fontSize,
        setFontSize,
        uiLanguage,
        setUiLanguage,
        translationLanguage,
        setTranslationLanguage,
        explanationLanguage,
        setExplanationLanguage,
        ui,
        isRTL,
        bookmarks,
        toggleBookmark,
        toggleFavorite,
        isBookmarked,
        isFavorite,
        notes,
        saveNote,
        progress,
        markVerseRead,
        searchHistory,
        addSearchHistory,
        clearSearchHistory,
        isSearchOpen,
        setIsSearchOpen,
        isLangModalOpen,
        setIsLangModalOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
