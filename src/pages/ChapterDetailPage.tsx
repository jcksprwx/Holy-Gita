import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  Globe,
  Volume2,
  Sparkles,
} from 'lucide-react';
import {
  cacheChapterForOffline,
  fetchChapterVerses,
  fetchChaptersMeta,
  isChapterCachedOffline,
} from '../services/gitaService';
import { useApp } from '../contexts/AppContext';
import { useAudio } from '../contexts/AudioContext';
import { ChapterArtworkBackdrop } from '../components/common/ChapterArtworkBackdrop';
import type { ChapterMeta, VerseData } from '../types/gita';

export const ChapterDetailPage: React.FC = () => {
  const { chapterNumber } = useParams<{ chapterNumber: string }>();
  const cnum = Math.min(18, Math.max(1, Number(chapterNumber) || 1));

  const { translationLanguage, progress, setIsLangModalOpen } = useApp();
  const { playVerse } = useAudio();

  const [meta, setMeta] = useState<ChapterMeta | null>(null);
  const [verses, setVerses] = useState<VerseData[]>([]);
  const [loading, setLoading] = useState(true);
  const [offlineReady, setOfflineReady] = useState(false);
  const [savingOffline, setSavingOffline] = useState(false);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchChaptersMeta(), fetchChapterVerses(cnum), isChapterCachedOffline(cnum)])
      .then(([allMeta, chVerses, cached]) => {
        const found = allMeta.find((m) => m.chapter_number === cnum) ?? null;
        setMeta(found);
        setVerses(chVerses);
        setOfflineReady(cached);
        if (found) {
          document.title = `Chapter ${cnum}: ${found.transliterated_name} — GitaVerse`;
        }
      })
      .finally(() => setLoading(false));
  }, [cnum]);

  const handleSaveOffline = async () => {
    setSavingOffline(true);
    const ok = await cacheChapterForOffline(cnum);
    setOfflineReady(ok);
    setSavingOffline(false);
  };

  const readCount = verses.filter((v) => progress.readVerses.includes(v.id)).length;
  const pct = verses.length ? Math.round((readCount / verses.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top breadcrumb & controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/chapters"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#665E52] hover:text-[#B58A45] dark:text-[#A9B4C4]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All 18 Chapters
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsLangModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#29251F]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#18253A] hover:border-[#B58A45] dark:border-[#F4EFE6]/15 dark:bg-[#192332] dark:text-[#FAF7F0]"
          >
            <Globe className="h-3.5 w-3.5 text-[#B58A45]" />
            Language
          </button>

          <button
            type="button"
            onClick={handleSaveOffline}
            disabled={savingOffline || offlineReady}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
              offlineReady
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                : 'border-[#29251F]/15 bg-white text-[#18253A] hover:border-[#B58A45] dark:border-[#F4EFE6]/15 dark:bg-[#192332] dark:text-[#FAF7F0]'
            }`}
          >
            {offlineReady ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Download className="h-3.5 w-3.5 text-[#B58A45]" />}
            {offlineReady ? 'Saved Offline' : savingOffline ? 'Saving...' : 'Save Chapter Offline'}
          </button>
        </div>
      </div>

      {loading || !meta ? (
        <div className="space-y-4">
          <div className="h-48 animate-pulse rounded-2xl bg-[#F1EBDD] dark:bg-[#192332]" />
          <div className="h-24 animate-pulse rounded-2xl bg-[#F1EBDD] dark:bg-[#192332]" />
        </div>
      ) : (
        <>
          {/* Chapter Intro Banner with Chapter-wise Background Artwork */}
          <section className="relative overflow-hidden rounded-2xl border border-[#B58A45]/30 bg-white/85 p-6 shadow-sm sm:p-8 dark:bg-[#192332]/85">
            <ChapterArtworkBackdrop chapterNumber={meta.chapter_number} opacityClass="opacity-35 dark:opacity-30" />
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-lg bg-[#18253A] px-3 py-1 text-xs font-semibold text-[#F0D79A] dark:bg-[#B58A45] dark:text-[#101722]">
                Chapter {meta.chapter_number} of 18 · {meta.verses_count} Verses
              </span>
              <span className="text-xs font-medium text-[#B58A45]">{meta.philosophical_topic}</span>
            </div>

            <p className="font-sanskrit mt-4 text-xl text-[#B58A45] sm:text-2xl">
              {meta.sanskrit_name}
            </p>
            <h1 className="font-serif-display mt-1 text-3xl font-semibold text-[#18253A] sm:text-5xl dark:text-[#FAF7F0]">
              {meta.transliterated_name}
            </h1>
            <p className="mt-1 text-sm text-[#665E52] dark:text-[#A9B4C4]">
              {meta.english_name} ({meta.name_meaning}) ·{' '}
              <span className="font-hindi">{meta.hindi_name}</span>
            </p>

            {/* Progress indicator */}
            <div className="mt-5">
              <div className="mb-1 flex justify-between text-xs text-[#665E52] dark:text-[#A9B4C4]">
                <span>Chapter Reading Progress</span>
                <span>{readCount} / {verses.length} verses ({pct}%)</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#F1EBDD] dark:bg-[#101722]">
                <div className="h-full rounded-full bg-[#B58A45] transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div className="mt-6 grid gap-6 border-t border-[#29251F]/10 pt-6 lg:grid-cols-12 dark:border-[#F4EFE6]/10">
              <div className="space-y-3 lg:col-span-7">
                <h2 className="font-serif-display text-xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
                  Chapter Summary
                </h2>
                <p className="text-sm leading-relaxed text-[#29251F]/90 dark:text-[#F4EFE6]/85">
                  {translationLanguage === 'hi' ? meta.summary_hi : meta.summary_en}
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF7F0] p-5 lg:col-span-5 dark:bg-[#101722]">
                <h2 className="flex items-center gap-1.5 font-serif-display text-lg font-semibold text-[#18253A] dark:text-[#F0D79A]">
                  <Sparkles className="h-4 w-4 text-[#B58A45]" />
                  Key Teachings
                </h2>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#665E52] dark:text-[#A9B4C4]">
                  {meta.key_teachings.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58A45]" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Quick-Jump Verse Pills */}
          <section className="mt-8 rounded-2xl border border-[#29251F]/10 bg-white/80 p-5 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/80">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#B58A45]">
                Quick Jump to Any Verse
              </span>
              <span className="text-xs text-[#665E52] dark:text-[#A9B4C4]">
                {verses.length} Verses
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {verses.map((v) => {
                const isRead = progress.readVerses.includes(v.id);
                return (
                  <Link
                    key={v.id}
                    to={`/gita/chapter/${cnum}/verse/${v.verse_number}`}
                    className={`inline-flex h-8 min-w-9 items-center justify-center rounded-lg px-2 text-xs font-medium transition hover:-translate-y-0.5 ${
                      isRead
                        ? 'bg-[#B58A45]/20 text-[#8E672B] ring-1 ring-[#B58A45]/40 dark:text-[#F0D79A]'
                        : 'bg-[#FAF7F0] text-[#18253A] hover:bg-[#18253A] hover:text-white dark:bg-[#101722] dark:text-[#FAF7F0] dark:hover:bg-[#B58A45] dark:hover:text-[#101722]'
                    }`}
                  >
                    {v.verse_number}
                  </Link>
                );
              })}
            </div>
          </section>

          {/* All Verses List */}
          <section className="mt-10 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
                All Verses in Chapter {cnum}
              </h2>
              <Link
                to={`/gita/chapter/${cnum}/verse/1`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B58A45] hover:underline"
              >
                Open Verse 1 Reader <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {verses.map((v) => {
                const isRead = progress.readVerses.includes(v.id);
                const trans =
                  v.translations.find(
                    (t) => t.language === translationLanguage && t.author.includes('Sivananda')
                  ) ||
                  v.translations.find((t) => t.language === translationLanguage) ||
                  v.translations.find((t) => t.language === 'en');

                return (
                  <div
                    key={v.id}
                    className="group rounded-2xl border border-[#29251F]/10 bg-white/85 p-5 transition hover:border-[#B58A45] dark:border-[#F4EFE6]/10 dark:bg-[#192332]/80"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/gita/chapter/${v.chapter_number}/verse/${v.verse_number}`}
                          className="rounded-lg bg-[#18253A]/8 px-2.5 py-1 text-xs font-semibold text-[#18253A] hover:bg-[#18253A] hover:text-white dark:bg-[#B58A45]/20 dark:text-[#F0D79A]"
                        >
                          Verse {v.chapter_number}.{v.verse_number}
                        </Link>
                        {isRead && (
                          <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-3 w-3" /> Read
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => playVerse(v.chapter_number, v.verse_number, v.sanskrit)}
                          aria-label={`Play recitation for verse ${v.chapter_number}.${v.verse_number}`}
                          className="rounded-lg border border-[#29251F]/10 p-1.5 text-[#665E52] hover:border-[#B58A45] hover:text-[#B58A45] dark:border-[#F4EFE6]/10 dark:text-[#A9B4C4]"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                        <Link
                          to={`/gita/chapter/${v.chapter_number}/verse/${v.verse_number}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#B58A45] hover:underline"
                        >
                          Read Verse <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>

                    <Link to={`/gita/chapter/${v.chapter_number}/verse/${v.verse_number}`} className="block">
                      <p className="font-sanskrit mt-3 whitespace-pre-line text-lg text-[#18253A] dark:text-[#F0D79A]">
                        {v.sanskrit}
                      </p>
                      {trans && (
                        <p className="mt-2 text-sm leading-relaxed text-[#29251F]/90 dark:text-[#F4EFE6]/85">
                          {trans.text}
                        </p>
                      )}
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Previous / Next Chapter Navigation */}
          <nav
            aria-label="Chapter navigation"
            className="mt-10 flex items-center justify-between gap-4 border-t border-[#29251F]/10 pt-6 dark:border-[#F4EFE6]/10"
          >
            {cnum > 1 ? (
              <Link
                to={`/chapters/${cnum - 1}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#29251F]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#18253A] hover:border-[#B58A45] dark:border-[#F4EFE6]/15 dark:bg-[#192332] dark:text-[#FAF7F0]"
              >
                <ArrowLeft className="h-4 w-4" />
                Chapter {cnum - 1}
              </Link>
            ) : (
              <span />
            )}

            {cnum < 18 && (
              <Link
                to={`/chapters/${cnum + 1}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#18253A] px-4 py-2.5 text-xs font-semibold text-[#FAF7F0] hover:bg-[#233554] dark:bg-[#B58A45] dark:text-[#101722]"
              >
                Chapter {cnum + 1}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </nav>
        </>
      )}
    </div>
  );
};
