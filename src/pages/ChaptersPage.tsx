import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { fetchChaptersMeta } from '../services/gitaService';
import { useApp } from '../contexts/AppContext';
import { ChapterArtworkBackdrop } from '../components/common/ChapterArtworkBackdrop';
import type { ChapterMeta } from '../types/gita';

export const ChaptersPage: React.FC = () => {
  const { progress } = useApp();
  const [chapters, setChapters] = useState<ChapterMeta[]>([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'All 18 Chapters — GitaVerse';
    fetchChaptersMeta()
      .then(setChapters)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return chapters;
    return chapters.filter(
      (c) =>
        String(c.chapter_number) === q ||
        c.english_name.toLowerCase().includes(q) ||
        c.transliterated_name.toLowerCase().includes(q) ||
        c.sanskrit_name.includes(q) ||
        c.philosophical_topic.toLowerCase().includes(q)
    );
  }, [chapters, filter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#29251F]/10 pb-8 md:flex-row md:items-end dark:border-[#F4EFE6]/10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B58A45]">
            Complete 18-Chapter Library
          </span>
          <h1 className="mt-1 font-serif-display text-4xl font-semibold text-[#18253A] sm:text-5xl dark:text-[#FAF7F0]">
            Chapters of the Bhagavad Gita
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#665E52] dark:text-[#A9B4C4]">
            Browse all 18 discourses (701 edition verses) from Arjuna’s initial dilemma in Kurukshetra to the synthesis of Karma, Bhakti, and Jnana Yoga.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#665E52]" />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter chapters by name or topic..."
            className="w-full rounded-xl border border-[#29251F]/15 bg-white py-2.5 pl-10 pr-4 text-sm text-[#29251F] focus:border-[#B58A45] focus:outline-none dark:border-[#F4EFE6]/15 dark:bg-[#192332] dark:text-[#FAF7F0]"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-64 animate-pulse rounded-2xl bg-[#F1EBDD] dark:bg-[#192332]"
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ch, idx) => {
            const readCount = progress.readVerses.filter((v) =>
              v.startsWith(`BG${ch.chapter_number}.`)
            ).length;
            const pct = Math.min(100, Math.round((readCount / ch.verses_count) * 100));

            return (
              <motion.article
                key={ch.chapter_number}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(idx * 0.025, 0.25) }}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#29251F]/10 bg-white/85 p-6 shadow-sm transition hover:border-[#B58A45] hover:shadow-md dark:border-[#F4EFE6]/10 dark:bg-[#192332]/85"
              >
                <ChapterArtworkBackdrop chapterNumber={ch.chapter_number} opacityClass="opacity-20 dark:opacity-20" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#18253A] px-2.5 py-1 font-semibold text-[#F0D79A] dark:bg-[#B58A45] dark:text-[#101722]">
                      <BookOpen className="h-3.5 w-3.5" />
                      Chapter {ch.chapter_number}
                    </span>
                    <span className="font-medium text-[#665E52] dark:text-[#A9B4C4]">
                      {ch.verses_count} Verses
                    </span>
                  </div>

                  <p className="font-sanskrit mt-4 text-base text-[#B58A45]">{ch.sanskrit_name}</p>
                  <h2 className="font-serif-display mt-0.5 text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
                    {ch.transliterated_name}
                  </h2>
                  <p className="text-xs text-[#665E52] dark:text-[#A9B4C4]">
                    {ch.english_name} · <span className="font-hindi">{ch.hindi_name}</span>
                  </p>
                  <div className="mt-2.5 inline-block rounded-md bg-[#F1EBDD] px-2.5 py-0.5 text-[11px] font-medium text-[#29251F] dark:bg-[#101722] dark:text-[#F0D79A]">
                    {ch.philosophical_topic}
                  </div>
                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#665E52] dark:text-[#A9B4C4]">
                    {ch.summary_en}
                  </p>
                </div>

                <div className="mt-6 space-y-3">
                  <div>
                    <div className="mb-1 flex justify-between text-[11px] text-[#665E52] dark:text-[#A9B4C4]">
                      <span>Reading progress</span>
                      <span>{pct}% ({readCount}/{ch.verses_count})</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#F1EBDD] dark:bg-[#101722]">
                      <div
                        className="h-full rounded-full bg-[#B58A45]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <Link
                    to={`/chapters/${ch.chapter_number}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#18253A] py-2.5 text-xs font-semibold text-[#FAF7F0] transition hover:bg-[#233554] dark:bg-[#B58A45] dark:text-[#101722]"
                  >
                    Start Reading
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
};
