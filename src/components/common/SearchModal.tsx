import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, History, ArrowRight, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../../contexts/AppContext';
import { fetchSearchIndex } from '../../services/gitaService';
import type { SearchIndexEntry } from '../../types/gita';

const SUGGESTIONS = [
  '2.47',
  'Karma',
  'Dharma',
  'Meditation',
  'Anger',
  'Fear',
  'Peace',
  'आत्मा',
  'कर्म',
  'धर्म',
];

function highlightMatch(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;
  const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === query.trim().toLowerCase() ? (
      <mark key={i} className="rounded bg-[#B58A45]/30 px-0.5 text-inherit">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, searchHistory, addSearchHistory, clearSearchHistory } =
    useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const [index, setIndex] = useState<SearchIndexEntry[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isSearchOpen && index.length === 0) {
      setLoading(true);
      fetchSearchIndex()
        .then((data) => setIndex(data))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [isSearchOpen, index.length]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    // Direct reference like 2.47 or 2:47
    const refMatch = q.match(/^(\d{1,2})[.:/\s]+(\d{1,2})$/);

    const filtered = index.filter((item) => {
      if (chapterFilter !== 'all' && item.c !== chapterFilter) return false;
      if (refMatch) {
        return item.c === Number(refMatch[1]) && item.v === Number(refMatch[2]);
      }
      return (
        item.id.toLowerCase().includes(q) ||
        item.en.toLowerCase().includes(q) ||
        item.hi.toLowerCase().includes(q) ||
        item.s.toLowerCase().includes(q) ||
        item.tr.toLowerCase().includes(q) ||
        item.wm.toLowerCase().includes(q)
      );
    });

    return filtered.slice(0, 30);
  }, [query, index, chapterFilter]);

  const handleSelectVerse = (c: number, v: number) => {
    if (query.trim()) addSearchHistory(query.trim());
    setIsSearchOpen(false);
    navigate(`/gita/chapter/${c}/verse/${v}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-14 backdrop-blur-sm sm:pt-20"
          onClick={() => setIsSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Global Gita Search"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[80vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#B58A45]/30 bg-[#FAF7F0] shadow-2xl dark:bg-[#101722]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[#29251F]/10 px-4 py-3.5 dark:border-[#F4EFE6]/10">
              <Search className="h-5 w-5 shrink-0 text-[#B58A45]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by verse (2.47), Sanskrit (कर्म), Hindi, transliteration, or concept (Peace)..."
                className="w-full bg-transparent text-sm text-[#29251F] placeholder-[#665E52] focus:outline-none sm:text-base dark:text-[#FAF7F0] dark:placeholder-[#A9B4C4]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="rounded-lg px-2 py-1 text-xs text-[#665E52] hover:bg-[#F1EBDD] dark:text-[#A9B4C4] dark:hover:bg-[#192332]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-[#665E52] hover:bg-[#F1EBDD] dark:text-[#A9B4C4] dark:hover:bg-[#192332]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Chapter filter bar */}
            <div className="flex items-center gap-2 overflow-x-auto border-b border-[#29251F]/10 bg-[#F1EBDD]/50 px-4 py-2 text-xs dark:border-[#F4EFE6]/10 dark:bg-[#192332]/60">
              <span className="shrink-0 font-medium text-[#665E52] dark:text-[#A9B4C4]">Filter:</span>
              <select
                aria-label="Filter search by chapter"
                value={chapterFilter}
                onChange={(e) =>
                  setChapterFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
                }
                className="rounded-lg border border-[#29251F]/15 bg-white px-2.5 py-1 text-xs text-[#29251F] dark:border-[#F4EFE6]/15 dark:bg-[#101722] dark:text-[#FAF7F0]"
              >
                <option value="all">All 18 Chapters (701 Verses)</option>
                {Array.from({ length: 18 }, (_, i) => i + 1).map((c) => (
                  <option key={c} value={c}>
                    Chapter {c}
                  </option>
                ))}
              </select>
              {query.trim() && (
                <span className="ml-auto shrink-0 text-[#665E52] dark:text-[#A9B4C4]">
                  {results.length} {results.length === 30 ? '+' : ''} matches
                </span>
              )}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4">
              {loading && (
                <div className="py-10 text-center text-sm text-[#665E52] dark:text-[#A9B4C4]">
                  Loading 701-verse search index...
                </div>
              )}

              {!loading && !query.trim() && (
                <div className="space-y-6">
                  <div>
                    <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#665E52] dark:text-[#A9B4C4]">
                      <Sparkles className="h-3.5 w-3.5 text-[#B58A45]" />
                      Popular Searches
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {SUGGESTIONS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setQuery(s)}
                          className="rounded-full border border-[#B58A45]/30 bg-white/80 px-3 py-1 text-xs font-medium text-[#29251F] transition hover:border-[#B58A45] hover:bg-[#B58A45]/10 dark:bg-[#192332] dark:text-[#FAF7F0]"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {searchHistory.length > 0 && (
                    <div>
                      <div className="mb-2.5 flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#665E52] dark:text-[#A9B4C4]">
                          <History className="h-3.5 w-3.5 text-[#B58A45]" />
                          Recent Searches
                        </span>
                        <button
                          type="button"
                          onClick={clearSearchHistory}
                          className="text-xs text-[#B58A45] hover:underline"
                        >
                          Clear history
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {searchHistory.map((h) => (
                          <button
                            key={h}
                            type="button"
                            onClick={() => setQuery(h)}
                            className="rounded-lg bg-[#F1EBDD] px-3 py-1.5 text-xs text-[#29251F] hover:bg-[#B58A45]/20 dark:bg-[#192332] dark:text-[#F4EFE6]"
                          >
                            {h}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {!loading && query.trim() && results.length === 0 && (
                <div className="py-12 text-center">
                  <p className="font-serif-display text-lg text-[#18253A] dark:text-[#FAF7F0]">
                    No verses matched "{query}"
                  </p>
                  <p className="mt-1 text-xs text-[#665E52] dark:text-[#A9B4C4]">
                    Try a verse number like 2.47, a Sanskrit word like कर्म, or a concept like Peace or Duty.
                  </p>
                </div>
              )}

              {!loading && results.length > 0 && (
                <div className="space-y-2.5">
                  {results.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectVerse(item.c, item.v)}
                      className="group flex w-full flex-col gap-1.5 rounded-xl border border-[#29251F]/10 bg-white/85 p-3.5 text-left transition hover:border-[#B58A45] dark:border-[#F4EFE6]/10 dark:bg-[#192332]/85"
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded-md bg-[#18253A] px-2 py-0.5 text-[11px] font-semibold text-[#F0D79A] dark:bg-[#B58A45] dark:text-[#101722]">
                          Chapter {item.c} · Verse {item.v}
                        </span>
                        <ArrowRight className="h-4 w-4 text-[#B58A45] opacity-0 transition group-hover:opacity-100" />
                      </div>
                      <p className="font-sanskrit text-sm text-[#18253A] dark:text-[#F0D79A]">
                        {highlightMatch(item.s, query)}
                      </p>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#29251F] dark:text-[#F4EFE6]">
                        {highlightMatch(item.en, query)}
                      </p>
                      {item.hi && (
                        <p className="font-hindi line-clamp-1 text-xs text-[#665E52] dark:text-[#A9B4C4]">
                          {highlightMatch(item.hi, query)}
                        </p>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
