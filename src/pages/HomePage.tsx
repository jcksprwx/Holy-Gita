import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Globe,
  Sparkles,
  Volume2,
  CheckCircle2,
} from 'lucide-react';
import { KurukshetraArtwork } from '../components/common/KurukshetraArtwork';
import { ChapterArtworkBackdrop } from '../components/common/ChapterArtworkBackdrop';
import { useApp } from '../contexts/AppContext';
import { useAudio } from '../contexts/AudioContext';
import { fetchChaptersMeta, fetchVerse } from '../services/gitaService';
import { LIFE_TOPICS, POPULAR_VERSES } from '../data/topics';
import { LANGUAGES } from '../data/languages';
import { getSimpleExplanation, getVerseOfTheDay } from '../data/simpleExplanations';
import type { ChapterMeta, VerseData } from '../types/gita';

export const HomePage: React.FC = () => {
  const { ui, progress, setIsLangModalOpen, explanationLanguage } = useApp();
  const { playVerse } = useAudio();

  const [chapters, setChapters] = useState<ChapterMeta[]>([]);
  const [dailyVerse, setDailyVerse] = useState<VerseData | null>(null);
  const votdRef = getVerseOfTheDay();

  useEffect(() => {
    document.title = 'GitaVerse — Ancient Wisdom. Infinite Understanding.';
    fetchChaptersMeta().then(setChapters).catch(() => {});
    fetchVerse(votdRef.chapter, votdRef.verse).then(setDailyVerse).catch(() => {});
  }, [votdRef.chapter, votdRef.verse]);

  const dailyGuide = dailyVerse
    ? getSimpleExplanation(dailyVerse, explanationLanguage === 'hi' ? 'hi' : 'en')
    : null;

  const dailyEn =
    dailyVerse?.translations.find((t) => t.language === 'en' && t.author.includes('Sivananda'))?.text ||
    dailyVerse?.translations.find((t) => t.language === 'en')?.text;

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#29251F]/10 bg-gradient-to-b from-[#FAF7F0] via-[#FAF7F0] to-[#F1EBDD]/70 py-14 sm:py-20 dark:border-[#F4EFE6]/10 dark:from-[#101722] dark:via-[#101722] dark:to-[#192332]/60">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B58A45]/35 bg-[#B58A45]/10 px-3.5 py-1 text-xs font-medium tracking-wide text-[#8E672B] dark:text-[#F0D79A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Ancient Wisdom. Infinite Understanding.</span>
            </div>

            <div className="space-y-2">
              <p className="font-sanskrit text-2xl font-semibold text-[#B58A45] sm:text-3xl">
                श्रीमद्भगवद्गीता
              </p>
              <h1 className="font-serif-display text-5xl font-semibold tracking-tight text-[#18253A] sm:text-6xl dark:text-[#FAF7F0]">
                Bhagavad Gita
              </h1>
              <p className="text-lg text-[#665E52] sm:text-xl dark:text-[#A9B4C4]">
                Timeless wisdom for every generation.
              </p>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-[#29251F]/85 sm:text-base dark:text-[#F4EFE6]/80">
              Read all 18 chapters and 701 verses in original Sanskrit Devanagari, IAST transliteration, word-by-word meanings, verified classical translations, and plain-language guides designed for everyday clarity.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to={
                  progress.lastRead
                    ? `/gita/chapter/${progress.lastRead.chapter}/verse/${progress.lastRead.verse}`
                    : '/gita/chapter/1/verse/1'
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#18253A] px-6 py-3.5 text-sm font-medium text-[#FAF7F0] shadow-lg shadow-[#18253A]/15 transition hover:bg-[#233554] dark:bg-[#B58A45] dark:text-[#101722] dark:hover:bg-[#D4A85C]"
              >
                {ui.beginReading}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/chapters"
                className="inline-flex items-center gap-2 rounded-xl border border-[#29251F]/20 bg-white/70 px-6 py-3.5 text-sm font-medium text-[#18253A] transition hover:border-[#B58A45] dark:border-[#F4EFE6]/20 dark:bg-[#192332] dark:text-[#FAF7F0]"
              >
                {ui.exploreChapters}
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 border-t border-[#29251F]/10 pt-6 sm:grid-cols-4 dark:border-[#F4EFE6]/10">
              {[
                { value: '18', label: 'Chapters' },
                { value: '701', label: 'Edition Verses (700 trad.)' },
                { value: '15', label: 'Supported Scripts' },
                { value: 'Daily', label: 'Wisdom & Audio' },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + idx * 0.08 }}
                >
                  <div className="font-serif-display text-2xl font-bold text-[#18253A] sm:text-3xl dark:text-[#F0D79A]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#665E52] dark:text-[#A9B4C4]">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <KurukshetraArtwork />
          </motion.div>
        </div>
      </section>

      {/* 1. CONTINUE READING */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#B58A45]/30 bg-[#F1EBDD]/70 p-6 sm:flex-row sm:items-center dark:bg-[#192332]/80">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B58A45]">
              {ui.continueReading}
            </span>
            {progress.lastRead ? (
              <>
                <h2 className="font-serif-display text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
                  Chapter {progress.lastRead.chapter} · Verse {progress.lastRead.verse}
                </h2>
                <p className="text-xs text-[#665E52] dark:text-[#A9B4C4]">
                  {progress.readVerses.length} of 701 verses read ({Math.round((progress.readVerses.length / 701) * 100)}% complete)
                </p>
              </>
            ) : (
              <>
                <h2 className="font-serif-display text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
                  Start Your Journey at Chapter 1, Verse 1
                </h2>
                <p className="text-xs text-[#665E52] dark:text-[#A9B4C4]">
                  No account required — your reading progress, notes, and bookmarks are saved automatically on this device.
                </p>
              </>
            )}
          </div>
          <Link
            to={
              progress.lastRead
                ? `/gita/chapter/${progress.lastRead.chapter}/verse/${progress.lastRead.verse}`
                : '/gita/chapter/1/verse/1'
            }
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#18253A] px-5 py-3 text-sm font-medium text-[#FAF7F0] transition hover:bg-[#233554] dark:bg-[#B58A45] dark:text-[#101722]"
          >
            {progress.lastRead ? 'Resume Reading' : 'Begin Chapter 1'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 2. FEATURED VERSE OF THE DAY */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#29251F]/12 bg-white/80 shadow-sm dark:border-[#F4EFE6]/12 dark:bg-[#192332]/75">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#29251F]/10 bg-[#18253A] px-6 py-4 text-[#FAF7F0] dark:border-[#F4EFE6]/10 dark:bg-[#0B111A]">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#F0D79A]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F0D79A]">
                {ui.verseOfTheDay}
              </span>
            </div>
            <span className="text-xs text-[#A9B4C4]">
              Chapter {votdRef.chapter} · Verse {votdRef.verse}
            </span>
          </div>

          {dailyVerse ? (
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <p className="font-sanskrit whitespace-pre-line text-xl leading-relaxed text-[#18253A] sm:text-2xl dark:text-[#F0D79A]">
                  {dailyVerse.sanskrit}
                </p>
                <p className="whitespace-pre-line text-sm italic text-[#665E52] dark:text-[#A9B4C4]">
                  {dailyVerse.transliteration}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      playVerse(dailyVerse.chapter_number, dailyVerse.verse_number, dailyVerse.sanskrit)
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-[#B58A45]/40 bg-[#B58A45]/10 px-4 py-2 text-xs font-medium text-[#8E672B] transition hover:bg-[#B58A45]/20 dark:text-[#F0D79A]"
                  >
                    <Volume2 className="h-4 w-4" />
                    Listen to Sanskrit Recitation
                  </button>
                  <Link
                    to={`/gita/chapter/${dailyVerse.chapter_number}/verse/${dailyVerse.verse_number}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#18253A] hover:text-[#B58A45] dark:text-[#FAF7F0]"
                  >
                    Open Full Verse Reader <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="space-y-4 border-t border-[#29251F]/10 pt-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 dark:border-[#F4EFE6]/10">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#B58A45]">
                    Verified Translation (Swami Sivananda)
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#29251F] dark:text-[#F4EFE6]">
                    {dailyEn}
                  </p>
                </div>
                {dailyGuide && (
                  <div className="rounded-xl bg-[#FAF7F0] p-4 dark:bg-[#101722]">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#18253A] dark:text-[#F0D79A]">
                      Simple Takeaway (Editorial Guide)
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#665E52] dark:text-[#A9B4C4]">
                      {dailyGuide.whatKrishnaSays}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="p-8 text-sm text-[#665E52]">Loading Verse of the Day...</div>
          )}
        </div>
      </section>

      {/* 3. EXPLORE ALL 18 CHAPTERS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B58A45]">
              Complete Library
            </span>
            <h2 className="mt-1 font-serif-display text-3xl font-semibold text-[#18253A] sm:text-4xl dark:text-[#FAF7F0]">
              Explore All 18 Chapters
            </h2>
          </div>
          <Link
            to="/chapters"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B58A45] hover:underline"
          >
            View full chapter index <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((ch, idx) => {
            const readInChapter = progress.readVerses.filter((id) =>
              id.startsWith(`BG${ch.chapter_number}.`)
            ).length;
            const pct = Math.min(100, Math.round((readInChapter / ch.verses_count) * 100));

            return (
              <motion.div
                key={ch.chapter_number}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.02, 0.2) }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#29251F]/10 bg-white/80 p-6 transition hover:-translate-y-0.5 hover:border-[#B58A45]/60 hover:shadow-lg dark:border-[#F4EFE6]/10 dark:bg-[#192332]/80"
              >
                <ChapterArtworkBackdrop chapterNumber={ch.chapter_number} opacityClass="opacity-20 dark:opacity-20" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-lg bg-[#18253A]/8 px-2.5 py-1 font-semibold text-[#18253A] dark:bg-[#B58A45]/20 dark:text-[#F0D79A]">
                      Chapter {ch.chapter_number}
                    </span>
                    <span className="text-[#665E52] dark:text-[#A9B4C4]">
                      {ch.verses_count} Verses
                    </span>
                  </div>

                  <p className="font-sanskrit mt-3 text-base text-[#B58A45]">
                    {ch.sanskrit_name}
                  </p>
                  <h3 className="font-serif-display mt-0.5 text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
                    {ch.transliterated_name}
                  </h3>
                  <p className="text-xs font-medium text-[#665E52] dark:text-[#A9B4C4]">
                    {ch.english_name} · <span className="font-hindi">{ch.hindi_name}</span>
                  </p>
                  <p className="mt-2 inline-block rounded-md bg-[#F1EBDD] px-2 py-0.5 text-[11px] font-medium text-[#29251F] dark:bg-[#101722] dark:text-[#F0D79A]">
                    {ch.philosophical_topic}
                  </p>
                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#665E52] dark:text-[#A9B4C4]">
                    {ch.summary_en}
                  </p>
                </div>

                <div className="mt-5 space-y-3 pt-2">
                  <div>
                    <div className="mb-1 flex justify-between text-[11px] text-[#665E52] dark:text-[#A9B4C4]">
                      <span>Progress</span>
                      <span>{readInChapter}/{ch.verses_count}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#F1EBDD] dark:bg-[#101722]">
                      <div
                        className="h-full rounded-full bg-[#B58A45] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <Link
                    to={`/chapters/${ch.chapter_number}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#29251F]/15 bg-[#FAF7F0] py-2.5 text-xs font-semibold text-[#18253A] transition group-hover:border-[#B58A45] group-hover:bg-[#18253A] group-hover:text-[#FAF7F0] dark:border-[#F4EFE6]/15 dark:bg-[#101722] dark:text-[#FAF7F0] dark:group-hover:bg-[#B58A45] dark:group-hover:text-[#101722]"
                  >
                    Start Reading
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. EXPLORE BY LIFE TOPICS */}
      <section className="border-y border-[#29251F]/10 bg-[#F1EBDD]/55 py-14 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B58A45]">
                Practical Wisdom
              </span>
              <h2 className="mt-1 font-serif-display text-3xl font-semibold text-[#18253A] sm:text-4xl dark:text-[#FAF7F0]">
                Explore by Life Topics
              </h2>
            </div>
            <Link
              to="/topics"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B58A45] hover:underline"
            >
              All 15 topics <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {LIFE_TOPICS.slice(0, 10).map((topic) => (
              <Link
                key={topic.slug}
                to={`/topics/${topic.slug}`}
                className="group rounded-2xl border border-[#29251F]/10 bg-white/85 p-5 transition hover:border-[#B58A45] hover:shadow-md dark:border-[#F4EFE6]/10 dark:bg-[#101722]/85"
              >
                <Compass className="h-5 w-5 text-[#B58A45] transition group-hover:rotate-12" />
                <h3 className="mt-3 font-serif-display text-xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
                  {topic.title}
                </h3>
                <p className="mt-1 text-[11px] text-[#B58A45]">{topic.sanskritConcept}</p>
                <p className="mt-2 line-clamp-2 text-xs text-[#665E52] dark:text-[#A9B4C4]">
                  {topic.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CHOOSE YOUR LANGUAGE */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B58A45]">
              Multilingual Architecture
            </span>
            <h2 className="mt-1 font-serif-display text-3xl font-semibold text-[#18253A] sm:text-4xl dark:text-[#FAF7F0]">
              Choose Your Language
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#665E52] dark:text-[#A9B4C4]">
              Configure interface, verse translation, and simplified explanation languages independently. Content availability is transparently verified—never fabricated.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsLangModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#18253A] px-4 py-2.5 text-xs font-medium text-[#FAF7F0] dark:bg-[#B58A45] dark:text-[#101722]"
          >
            <Globe className="h-4 w-4" />
            Open Language Selector
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => setIsLangModalOpen(true)}
              className="flex flex-col items-start rounded-xl border border-[#29251F]/10 bg-white/80 p-3.5 text-left transition hover:border-[#B58A45] dark:border-[#F4EFE6]/10 dark:bg-[#192332]/80"
            >
              <span className="text-sm font-semibold text-[#18253A] dark:text-[#FAF7F0]">
                {lang.name}
              </span>
              <span className="text-sm text-[#B58A45]">{lang.nativeName}</span>
              <span className="mt-2 inline-flex items-center gap-1 text-[10px]">
                {lang.availabilityStatus === 'complete' ? (
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" /> 701/701 verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#8E672B] dark:text-[#F0D79A]">
                    <CheckCircle2 className="h-3 w-3" /> Active · Live EN→{lang.code.toUpperCase()}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 6. POPULAR VERSES */}
      <section className="border-t border-[#29251F]/10 bg-[#F1EBDD]/45 py-14 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B58A45]">
              Most Visited Shlokas
            </span>
            <h2 className="mt-1 font-serif-display text-3xl font-semibold text-[#18253A] sm:text-4xl dark:text-[#FAF7F0]">
              Popular Verses
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_VERSES.map((pv) => (
              <Link
                key={`${pv.chapter}.${pv.verse}`}
                to={`/gita/chapter/${pv.chapter}/verse/${pv.verse}`}
                className="flex items-center justify-between rounded-2xl border border-[#29251F]/10 bg-white/85 p-5 transition hover:border-[#B58A45] hover:shadow-md dark:border-[#F4EFE6]/10 dark:bg-[#101722]/85"
              >
                <div>
                  <span className="text-xs font-semibold text-[#B58A45]">
                    Chapter {pv.chapter} · Verse {pv.verse}
                  </span>
                  <h3 className="mt-1 font-serif-display text-xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
                    {pv.label}
                  </h3>
                </div>
                <ArrowRight className="h-4 w-4 text-[#B58A45]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. UNDERSTANDING THE GITA & 8. ABOUT */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#29251F]/10 bg-white/80 p-7 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/80">
            <BookOpen className="h-6 w-6 text-[#B58A45]" />
            <h2 className="mt-3 font-serif-display text-3xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
              Understanding the Gita
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#665E52] dark:text-[#A9B4C4]">
              Every verse in GitaVerse is structured in layers so beginners and scholars alike can read comfortably: original Sanskrit Devanagari, IAST transliteration, word-by-word meanings, multiple verified translations, traditional commentaries, and a dedicated simple-language guide.
            </p>
          </div>

          <div className="rounded-2xl border border-[#29251F]/10 bg-[#18253A] p-7 text-[#FAF7F0] dark:border-[#F4EFE6]/10 dark:bg-[#0B111A]">
            <Sparkles className="h-6 w-6 text-[#F0D79A]" />
            <h2 className="mt-3 font-serif-display text-3xl font-semibold">
              About the Bhagavad Gita
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A9B4C4]">
              Spoken on the battlefield of Kurukshetra as a dialogue between Arjuna and Sri Krishna, the 18-chapter Bhagavad Gita synthesizes Karma Yoga (selfless action), Bhakti Yoga (loving devotion), Jnana Yoga (discriminative wisdom), and Dhyana Yoga (meditative stillness) into a timeless guide for human life.
            </p>
            <Link
              to="/about"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0D79A] hover:underline"
            >
              Read about sources & licensing <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
