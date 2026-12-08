import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Heart,
  Volume2,
  Copy,
  Check,
  Share2,
  Download,
  ChevronDown,
  Globe,
  Sparkles,
  BookOpen,
  Lightbulb,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';
import { fetchChapterVerses, fetchChaptersMeta } from '../services/gitaService';
import { useApp } from '../contexts/AppContext';
import { useAudio } from '../contexts/AudioContext';
import { getLanguageConfig } from '../data/languages';
import { getSimpleExplanation } from '../data/simpleExplanations';
import { LIFE_TOPICS } from '../data/topics';
import { downloadVerseCardImage } from '../utils/verseImageExport';
import { translateFromEnglish } from '../services/translateService';
import { ChapterArtworkBackdrop } from '../components/common/ChapterArtworkBackdrop';
import type { ChapterMeta, SimpleExplanation, VerseData } from '../types/gita';

export const VerseReaderPage: React.FC = () => {
  const { chapterNumber, verseNumber } = useParams<{
    chapterNumber: string;
    verseNumber: string;
  }>();
  const navigate = useNavigate();

  const cnum = Math.min(18, Math.max(1, Number(chapterNumber) || 1));
  const vnum = Math.max(1, Number(verseNumber) || 1);

  const {
    theme,
    fontSize,
    setFontSize,
    ui,
    translationLanguage,
    setTranslationLanguage,
    explanationLanguage,
    setExplanationLanguage,
    isBookmarked,
    isFavorite,
    toggleBookmark,
    toggleFavorite,
    notes,
    saveNote,
    markVerseRead,
    setIsLangModalOpen,
  } = useApp();

  const { playVerse, speakTranslationTTS } = useAudio();

  const [chapterMeta, setChapterMeta] = useState<ChapterMeta | null>(null);
  const [chapterVerses, setChapterVerses] = useState<VerseData[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedAuthor, setSelectedAuthor] = useState<string>('');
  const [simpleOpen, setSimpleOpen] = useState(true);
  const [deeperOpen, setDeeperOpen] = useState(false);
  const [wordsOpen, setWordsOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [liveTranslatedText, setLiveTranslatedText] = useState<string | null>(null);
  const [translatingText, setTranslatingText] = useState(false);
  const [translationError, setTranslationError] = useState<string | null>(null);
  const [liveGuide, setLiveGuide] = useState<SimpleExplanation | null>(null);
  const [translatingGuide, setTranslatingGuide] = useState(false);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchChaptersMeta(), fetchChapterVerses(cnum)])
      .then(([metas, verses]) => {
        setChapterMeta(metas.find((m) => m.chapter_number === cnum) ?? null);
        setChapterVerses(verses);
      })
      .finally(() => setLoading(false));
  }, [cnum]);

  const verse = useMemo(
    () => chapterVerses.find((v) => v.verse_number === vnum) ?? null,
    [chapterVerses, vnum]
  );

  useEffect(() => {
    if (verse) {
      document.title = `Chapter ${cnum} · Verse ${vnum} — Bhagavad Gita | GitaVerse`;
      markVerseRead(cnum, vnum);
      setNoteDraft(notes[verse.id] ?? '');
      setSelectedAuthor('');
    }
  }, [verse, cnum, vnum, markVerseRead, notes]);

  const currentIdx = chapterVerses.findIndex((v) => v.verse_number === vnum);
  const prevVerse = currentIdx > 0 ? chapterVerses[currentIdx - 1] : null;
  const nextVerse =
    currentIdx >= 0 && currentIdx + 1 < chapterVerses.length
      ? chapterVerses[currentIdx + 1]
      : null;

  const langConfig = getLanguageConfig(translationLanguage);

  // Available translations in selected language
  const matchingTranslations = useMemo(() => {
    if (!verse) return [];
    return verse.translations.filter((t) => t.language === translationLanguage);
  }, [verse, translationLanguage]);

  const isMissingTranslation =
    translationLanguage !== 'sa' && matchingTranslations.length === 0;

  const fallbackEnglishTranslations = useMemo(() => {
    if (!verse) return [];
    return verse.translations.filter((t) => t.language === 'en');
  }, [verse]);

  const displayTranslations =
    matchingTranslations.length > 0 ? matchingTranslations : fallbackEnglishTranslations;

  const activeTranslation = useMemo(() => {
    if (displayTranslations.length === 0) return null;
    if (selectedAuthor) {
      const found = displayTranslations.find((t) => t.author === selectedAuthor);
      if (found) return found;
    }
    return (
      displayTranslations.find((t) => t.author.includes('Sivananda')) || displayTranslations[0]
    );
  }, [displayTranslations, selectedAuthor]);

  const parsedWordMeanings = useMemo(() => {
    if (!verse?.word_meanings) return [];
    return verse.word_meanings
      .split(';')
      .map((pair) => pair.trim())
      .filter(Boolean)
      .map((pair) => {
        const parts = pair.split(/—|–|-/);
        return {
          word: parts[0]?.trim() || pair,
          meaning: parts.slice(1).join('—').trim(),
        };
      });
  }, [verse]);

  const simpleGuide = useMemo(() => {
    if (!verse) return null;
    return getSimpleExplanation(verse, explanationLanguage === 'hi' ? 'hi' : 'en');
  }, [verse, explanationLanguage]);

  // Live-translate verified English verse text when a live-translated language is selected
  useEffect(() => {
    let cancelled = false;
    setTranslationError(null);
    if (
      !verse ||
      !activeTranslation ||
      langConfig.availabilityStatus !== 'live-translated'
    ) {
      setLiveTranslatedText(null);
      setTranslatingText(false);
      return;
    }
    setTranslatingText(true);
    translateFromEnglish(
      activeTranslation.text,
      translationLanguage,
      `${verse.id}_${activeTranslation.id}`
    )
      .then((res) => {
        if (!cancelled) setLiveTranslatedText(res);
      })
      .catch(() => {
        if (!cancelled) {
          setLiveTranslatedText(null);
          setTranslationError('Live translation service temporarily unavailable. Showing verified English below.');
        }
      })
      .finally(() => {
        if (!cancelled) setTranslatingText(false);
      });
    return () => {
      cancelled = true;
    };
  }, [verse, activeTranslation, translationLanguage, langConfig.availabilityStatus]);

  // Live-translate Simple Guide if explanationLanguage is one of the 12 other languages
  useEffect(() => {
    let cancelled = false;
    if (
      !verse ||
      !simpleGuide ||
      explanationLanguage === 'en' ||
      explanationLanguage === 'hi' ||
      explanationLanguage === 'sa'
    ) {
      setLiveGuide(null);
      setTranslatingGuide(false);
      return;
    }
    const baseEn = getSimpleExplanation(verse, 'en');
    setTranslatingGuide(true);

    Promise.all([
      translateFromEnglish(baseEn.whatKrishnaSays, explanationLanguage, `g1_${verse.id}`),
      translateFromEnglish(baseEn.meaning, explanationLanguage, `g2_${verse.id}`),
      translateFromEnglish(baseEn.whyItMatters, explanationLanguage, `g3_${verse.id}`),
      translateFromEnglish(baseEn.everydayApplication, explanationLanguage, `g4_${verse.id}`),
      translateFromEnglish(baseEn.practicalExample, explanationLanguage, `g5_${verse.id}`),
      translateFromEnglish(baseEn.keyTakeaway, explanationLanguage, `g6_${verse.id}`),
    ])
      .then(([whatKrishnaSays, meaning, whyItMatters, everydayApplication, practicalExample, keyTakeaway]) => {
        if (cancelled) return;
        setLiveGuide({
          ...baseEn,
          whatKrishnaSays,
          meaning,
          whyItMatters,
          everydayApplication,
          practicalExample,
          keyTakeaway,
        });
      })
      .catch(() => {
        if (!cancelled) setLiveGuide(null);
      })
      .finally(() => {
        if (!cancelled) setTranslatingGuide(false);
      });

    return () => {
      cancelled = true;
    };
  }, [verse, simpleGuide, explanationLanguage]);

  const relatedLinks = useMemo(() => {
    if (!verse) return [];
    const fromTopics: Array<{ chapter: number; verse: number; reason: string }> = [];
    for (const topic of LIFE_TOPICS) {
      if (topic.verses.some((tv) => tv.chapter === cnum && tv.verse === vnum)) {
        for (const tv of topic.verses) {
          if (tv.chapter !== cnum || tv.verse !== vnum) {
            fromTopics.push({ chapter: tv.chapter, verse: tv.verse, reason: topic.title });
          }
        }
      }
    }
    if (fromTopics.length > 0) return fromTopics.slice(0, 4);
    const fallbacks: Array<{ chapter: number; verse: number; reason: string }> = [];
    if (prevVerse) fallbacks.push({ chapter: cnum, verse: prevVerse.verse_number, reason: 'Preceding verse' });
    if (nextVerse) fallbacks.push({ chapter: cnum, verse: nextVerse.verse_number, reason: 'Following verse' });
    fallbacks.push({ chapter: 2, verse: 47, reason: 'Core Karma Yoga' });
    return fallbacks.slice(0, 3);
  }, [verse, cnum, vnum, prevVerse, nextVerse]);

  const handleCopy = () => {
    if (!verse) return;
    const content = `Bhagavad Gita ${cnum}.${vnum}\n\n${verse.sanskrit}\n\n${
      activeTranslation?.text ?? ''
    }\n— ${activeTranslation?.author ?? ''}\n\nRead on GitaVerse: ${window.location.href}`;
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `Bhagavad Gita Chapter ${cnum}, Verse ${vnum}`,
          text: activeTranslation?.text || verse?.sanskrit || '',
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      handleCopy();
    }
  };

  const handleSaveNote = () => {
    if (!verse) return;
    saveNote(verse.id, noteDraft);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-12">
        <div className="h-12 w-48 animate-pulse rounded-xl bg-[#F1EBDD] dark:bg-[#192332]" />
        <div className="h-56 animate-pulse rounded-2xl bg-[#F1EBDD] dark:bg-[#192332]" />
        <div className="h-44 animate-pulse rounded-2xl bg-[#F1EBDD] dark:bg-[#192332]" />
      </div>
    );
  }

  if (!verse) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-serif-display text-3xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
          Verse {cnum}.{vnum} not found
        </h1>
        <p className="mt-2 text-sm text-[#665E52] dark:text-[#A9B4C4]">
          Chapter {cnum} has {chapterVerses.length} verses in this edition.
        </p>
        <Link
          to={`/chapters/${cnum}`}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#18253A] px-5 py-2.5 text-xs font-semibold text-[#FAF7F0] dark:bg-[#B58A45] dark:text-[#101722]"
        >
          Return to Chapter {cnum}
        </Link>
      </div>
    );
  }

  const bookmarked = isBookmarked(verse.id);
  const favorited = isFavorite(verse.id);
  const chapterProgressPct = chapterVerses.length
    ? Math.round(((currentIdx + 1) / chapterVerses.length) * 100)
    : 0;

  const sanskritSizeClass =
    fontSize === 'sm'
      ? 'text-xl sm:text-2xl'
      : fontSize === 'lg'
        ? 'text-3xl sm:text-4xl'
        : 'text-2xl sm:text-3xl';

  const transSizeClass =
    fontSize === 'sm'
      ? 'text-sm sm:text-base'
      : fontSize === 'lg'
        ? 'text-lg sm:text-xl'
        : 'text-base sm:text-lg';

  const quickLangs: Array<{ code: typeof translationLanguage; label: string }> = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'sa', label: 'संस्कृतम्' },
    { code: 'as', label: 'অসমীয়া' },
    { code: 'bn', label: 'বাংলা' },
    { code: 'ta', label: 'தமிழ்' },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 pb-28 sm:px-6 lg:px-8">
      {/* Chapter Progress Indicator */}
      <div className="mb-4">
        <div className="mb-1 flex items-center justify-between text-[11px] text-[#665E52] dark:text-[#A9B4C4]">
          <span>
            Chapter {cnum} Progress · Verse {vnum} of {chapterVerses.length}
          </span>
          <span>{chapterProgressPct}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-[#F1EBDD] dark:bg-[#192332]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${chapterProgressPct}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-[#B58A45] to-[#E6C37A]"
          />
        </div>
      </div>

      {/* Top Bar: Breadcrumb + Chapter/Verse Jumpers */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[#665E52] dark:text-[#A9B4C4]">
          <Link to={`/chapters/${cnum}`} className="inline-flex items-center gap-1 hover:text-[#B58A45]">
            <ArrowLeft className="h-3.5 w-3.5" />
            Chapter {cnum}: {chapterMeta?.transliterated_name}
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Jump to chapter"
            value={cnum}
            onChange={(e) => navigate(`/gita/chapter/${e.target.value}/verse/1`)}
            className="rounded-xl border border-[#29251F]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#18253A] dark:border-[#F4EFE6]/15 dark:bg-[#192332] dark:text-[#FAF7F0]"
          >
            {Array.from({ length: 18 }, (_, i) => i + 1).map((ch) => (
              <option key={ch} value={ch}>
                Ch. {ch}
              </option>
            ))}
          </select>

          <select
            aria-label="Jump to verse in chapter"
            value={vnum}
            onChange={(e) => navigate(`/gita/chapter/${cnum}/verse/${e.target.value}`)}
            className="rounded-xl border border-[#29251F]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#18253A] dark:border-[#F4EFE6]/15 dark:bg-[#192332] dark:text-[#FAF7F0]"
          >
            {chapterVerses.map((v) => (
              <option key={v.id} value={v.verse_number}>
                Verse {cnum}.{v.verse_number}
              </option>
            ))}
          </select>

          {/* Font Size Comfort Control */}
          <div className="inline-flex items-center rounded-xl border border-[#29251F]/15 bg-white p-0.5 dark:border-[#F4EFE6]/15 dark:bg-[#192332]">
            {(['sm', 'md', 'lg'] as const).map((sz, idx) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontSize(sz)}
                aria-label={`Set reading text size ${sz}`}
                className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                  fontSize === sz
                    ? 'bg-[#18253A] text-[#FAF7F0] dark:bg-[#B58A45] dark:text-[#101722]'
                    : 'text-[#665E52] hover:text-[#18253A] dark:text-[#A9B4C4]'
                }`}
              >
                {idx === 0 ? 'A-' : idx === 1 ? 'A' : 'A+'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 1-Click Quick Language Pill Bar */}
      <div className="mb-6 flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#29251F]/10 bg-[#F1EBDD]/55 p-2 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/65">
        <span className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[#665E52] dark:text-[#A9B4C4]">
          Read in:
        </span>
        {quickLangs.map((ql) => {
          const active = translationLanguage === ql.code;
          return (
            <button
              key={ql.code}
              type="button"
              onClick={() => {
                setTranslationLanguage(ql.code);
                if (ql.code !== 'sa') setExplanationLanguage(ql.code);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                active
                  ? 'bg-[#18253A] text-[#F0D79A] shadow-sm dark:bg-[#B58A45] dark:text-[#101722]'
                  : 'bg-white/80 text-[#29251F] hover:border-[#B58A45] hover:bg-white dark:bg-[#101722]/75 dark:text-[#F4EFE6]'
              }`}
            >
              {ql.label}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setIsLangModalOpen(true)}
          className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-[#B58A45]/40 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#8E672B] transition hover:bg-[#B58A45]/10 dark:bg-[#101722] dark:text-[#F0D79A]"
        >
          <Globe className="h-3.5 w-3.5" />
          All 15 Languages
        </button>
      </div>

      {/* A. VERSE NUMBER & B. ORIGINAL SANSKRIT & C. TRANSLITERATION */}
      <motion.section
        key={verse.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl border border-[#B58A45]/35 bg-white/90 p-6 shadow-sm sm:p-10 dark:bg-[#192332]/90"
      >
        <ChapterArtworkBackdrop chapterNumber={cnum} opacityClass="opacity-20 dark:opacity-20" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-[#18253A] px-4 py-1 text-xs font-semibold tracking-wider text-[#F0D79A] dark:bg-[#B58A45] dark:text-[#101722]">
            Chapter {cnum} · Verse {vnum}
          </span>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => playVerse(cnum, vnum, verse.sanskrit)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#B58A45]/15 px-3 py-1.5 text-xs font-semibold text-[#8E672B] transition hover:bg-[#B58A45]/25 dark:text-[#F0D79A]"
            >
              <Volume2 className="h-4 w-4" />
              Recite
            </button>
            <button
              type="button"
              onClick={() => toggleBookmark(cnum, vnum)}
              aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark verse'}
              className={`rounded-xl border p-2 transition ${
                bookmarked
                  ? 'border-[#B58A45] bg-[#B58A45]/15 text-[#B58A45]'
                  : 'border-[#29251F]/12 text-[#665E52] hover:border-[#B58A45] dark:border-[#F4EFE6]/12 dark:text-[#A9B4C4]'
              }`}
            >
              <Bookmark className="h-4 w-4" fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() => toggleFavorite(cnum, vnum)}
              aria-label={favorited ? 'Remove favorite' : 'Favorite verse'}
              className={`rounded-xl border p-2 transition ${
                favorited
                  ? 'border-rose-500 bg-rose-500/10 text-rose-500'
                  : 'border-[#29251F]/12 text-[#665E52] hover:border-rose-400 dark:border-[#F4EFE6]/12 dark:text-[#A9B4C4]'
              }`}
            >
              <Heart className="h-4 w-4" fill={favorited ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy verse"
              className="rounded-xl border border-[#29251F]/12 p-2 text-[#665E52] hover:border-[#B58A45] dark:border-[#F4EFE6]/12 dark:text-[#A9B4C4]"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share verse"
              className="rounded-xl border border-[#29251F]/12 p-2 text-[#665E52] hover:border-[#B58A45] dark:border-[#F4EFE6]/12 dark:text-[#A9B4C4]"
            >
              <Share2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                downloadVerseCardImage({
                  chapter: cnum,
                  verse: vnum,
                  sanskrit: verse.sanskrit,
                  translation: activeTranslation?.text ?? '',
                  author: activeTranslation?.author ?? 'GitaVerse',
                  dark: theme === 'dark',
                })
              }
              aria-label="Download verse as image"
              title="Download verse card image"
              className="rounded-xl border border-[#29251F]/12 p-2 text-[#665E52] hover:border-[#B58A45] dark:border-[#F4EFE6]/12 dark:text-[#A9B4C4]"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* B. ORIGINAL SANSKRIT */}
        <div className="relative z-10 mt-8 text-center">
          <p className={`font-sanskrit whitespace-pre-line font-medium leading-loose text-[#18253A] dark:text-[#F0D79A] ${sanskritSizeClass}`}>
            {verse.sanskrit}
          </p>
        </div>

        {/* C. TRANSLITERATION */}
        <div className="mt-6 border-t border-[#29251F]/10 pt-5 text-center dark:border-[#F4EFE6]/10">
          <div className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-[#B58A45]">
            {ui.transliterationTitle}
          </div>
          <p className="whitespace-pre-line text-sm italic leading-relaxed text-[#665E52] sm:text-base dark:text-[#A9B4C4]">
            {verse.transliteration}
          </p>
        </div>
      </motion.section>

      {/* D. WORD-BY-WORD MEANING */}
      <section className="mt-6 rounded-2xl border border-[#29251F]/10 bg-white/80 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/80">
        <button
          type="button"
          onClick={() => setWordsOpen((o) => !o)}
          aria-expanded={wordsOpen}
          className="flex w-full items-center justify-between px-6 py-4 text-left"
        >
          <span className="font-serif-display text-xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
            {ui.wordByWordTitle}
          </span>
          <ChevronDown
            className={`h-5 w-5 text-[#B58A45] transition-transform ${wordsOpen ? 'rotate-180' : ''}`}
          />
        </button>
        <AnimatePresence>
          {wordsOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[#29251F]/10 px-6 py-4 dark:border-[#F4EFE6]/10"
            >
              <div className="flex flex-wrap gap-2">
                {parsedWordMeanings.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#29251F]/10 bg-[#FAF7F0] px-3 py-2 text-xs dark:border-[#F4EFE6]/10 dark:bg-[#101722]"
                  >
                    <span className="font-semibold text-[#18253A] dark:text-[#F0D79A]">
                      {item.word}
                    </span>
                    {item.meaning && (
                      <span className="text-[#665E52] dark:text-[#A9B4C4]"> — {item.meaning}</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* E. ORIGINAL TRANSLATION */}
      <section className="mt-6 rounded-2xl border border-[#29251F]/10 bg-white/85 p-6 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/85">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#B58A45]">
              {ui.translationTitle} · {langConfig.name}
            </span>
            <h2 className="font-serif-display text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
              Authenticated Translation
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {displayTranslations.length > 1 && (
              <select
                aria-label="Select translator"
                value={activeTranslation?.author ?? ''}
                onChange={(e) => setSelectedAuthor(e.target.value)}
                className="rounded-xl border border-[#29251F]/15 bg-[#FAF7F0] px-3 py-1.5 text-xs font-medium text-[#18253A] dark:border-[#F4EFE6]/15 dark:bg-[#101722] dark:text-[#FAF7F0]"
              >
                {displayTranslations.map((t) => (
                  <option key={t.id} value={t.author}>
                    {t.author}
                  </option>
                ))}
              </select>
            )}

            {activeTranslation && (
              <button
                type="button"
                onClick={() =>
                  speakTranslationTTS(
                    activeTranslation.text,
                    activeTranslation.language,
                    cnum,
                    vnum
                  )
                }
                title="Listen via Synthetic Browser Text-to-Speech"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#29251F]/15 px-3 py-1.5 text-xs font-medium text-[#665E52] hover:border-[#B58A45] hover:text-[#B58A45] dark:border-[#F4EFE6]/15 dark:text-[#A9B4C4]"
              >
                <Volume2 className="h-3.5 w-3.5" />
                Read Aloud (TTS)
              </button>
            )}
          </div>
        </div>

        {isMissingTranslation && langConfig.availabilityStatus === 'live-translated' && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#B58A45]/35 bg-[#B58A45]/10 px-3.5 py-2.5 text-xs text-[#8E672B] dark:text-[#F0D79A]">
            <span>
              <strong>Live Translation Active:</strong> Translated from verified English ({activeTranslation?.author}) into{' '}
              <strong>{langConfig.name} ({langConfig.nativeName})</strong>.
            </span>
          </div>
        )}

        {translationError && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{translationError}</span>
          </div>
        )}

        {translationLanguage === 'sa' ? (
          <p className="font-sanskrit mt-4 text-lg leading-relaxed text-[#18253A] dark:text-[#F0D79A]">
            {verse.sanskrit}
          </p>
        ) : (
          activeTranslation && (
            <div className="mt-4 space-y-3">
              {translatingText ? (
                <div className="h-16 animate-pulse rounded-xl bg-[#F1EBDD] dark:bg-[#101722]" />
              ) : (
                <p
                  dir={langConfig.dir}
                  className={`leading-relaxed text-[#29251F] dark:text-[#FAF7F0] ${transSizeClass} ${
                    liveTranslatedText ? langConfig.fontClass : activeTranslation.language === 'hi' ? 'font-hindi' : ''
                  }`}
                >
                  {liveTranslatedText ?? activeTranslation.text}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#29251F]/10 pt-3 text-xs text-[#665E52] dark:border-[#F4EFE6]/10 dark:text-[#A9B4C4]">
                <span>
                  {liveTranslatedText ? 'Base English Translator: ' : 'Translator: '}
                  <strong>{activeTranslation.author}</strong>
                </span>
                <span>
                  {liveTranslatedText
                    ? `Live EN→${langConfig.code.toUpperCase()} · Base: ${activeTranslation.license}`
                    : `Source: ${activeTranslation.source} · ${activeTranslation.license}`}
                </span>
              </div>
            </div>
          )
        )}
      </section>

      {/* F. SIMPLE LANGUAGE EXPLANATION */}
      {simpleGuide && (
        <section className="mt-6 overflow-hidden rounded-2xl border border-[#B58A45]/40 bg-[#F1EBDD]/75 dark:bg-[#192332]">
          <button
            type="button"
            onClick={() => setSimpleOpen((o) => !o)}
            aria-expanded={simpleOpen}
            className="flex w-full items-center justify-between px-6 py-4 text-left"
          >
            <div className="flex items-center gap-2.5">
              <Lightbulb className="h-5 w-5 text-[#B58A45]" />
              <div>
                <span className="font-serif-display text-xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
                  {ui.simpleExplanationTitle}
                </span>
                <p className="text-[11px] text-[#665E52] dark:text-[#A9B4C4]">
                  GitaVerse Editorial Study Guide · Independently written plain-language guide (distinct from authenticated translations)
                </p>
              </div>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-[#B58A45] transition-transform ${
                simpleOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {simpleOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden border-t border-[#B58A45]/20 px-6 py-5"
              >
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#665E52] dark:text-[#A9B4C4]">Guide language:</span>
                  {(['en', 'hi'] as const).map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setExplanationLanguage(l)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                        explanationLanguage === l
                          ? 'bg-[#18253A] text-[#FAF7F0] dark:bg-[#B58A45] dark:text-[#101722]'
                          : 'bg-white/70 text-[#29251F] dark:bg-[#101722] dark:text-[#F4EFE6]'
                      }`}
                    >
                      {l === 'en' ? 'Simple English' : 'सरल हिन्दी'}
                    </button>
                  ))}
                  {translationLanguage !== 'en' && translationLanguage !== 'hi' && translationLanguage !== 'sa' && (
                    <button
                      type="button"
                      onClick={() => setExplanationLanguage(translationLanguage)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                        explanationLanguage === translationLanguage
                          ? 'bg-[#18253A] text-[#FAF7F0] dark:bg-[#B58A45] dark:text-[#101722]'
                          : 'bg-white/70 text-[#29251F] dark:bg-[#101722] dark:text-[#F4EFE6]'
                      }`}
                    >
                      {langConfig.name} ({langConfig.nativeName})
                    </button>
                  )}
                  {translatingGuide && (
                    <span className="text-xs italic text-[#B58A45]">Translating...</span>
                  )}
                </div>

                <div className={`grid gap-4 sm:grid-cols-2 ${liveGuide ? getLanguageConfig(explanationLanguage).fontClass : simpleGuide.language === 'hi' ? 'font-hindi' : ''}`} dir={liveGuide ? getLanguageConfig(explanationLanguage).dir : 'ltr'}>
                  <div className="rounded-xl bg-white/80 p-4 dark:bg-[#101722]/80">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B58A45]">
                      What Krishna is saying
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#29251F] dark:text-[#F4EFE6]">
                      {(liveGuide ?? simpleGuide).whatKrishnaSays}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/80 p-4 dark:bg-[#101722]/80">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B58A45]">
                      What the verse actually means
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#29251F] dark:text-[#F4EFE6]">
                      {(liveGuide ?? simpleGuide).meaning}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/80 p-4 dark:bg-[#101722]/80">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B58A45]">
                      Why it matters
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#29251F] dark:text-[#F4EFE6]">
                      {(liveGuide ?? simpleGuide).whyItMatters}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/80 p-4 dark:bg-[#101722]/80">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B58A45]">
                      Everyday life application
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#29251F] dark:text-[#F4EFE6]">
                      {(liveGuide ?? simpleGuide).everydayApplication}
                    </p>
                  </div>
                </div>

                <div className={`mt-4 rounded-xl border border-[#B58A45]/30 bg-white/90 p-4 dark:bg-[#101722] ${liveGuide ? getLanguageConfig(explanationLanguage).fontClass : simpleGuide.language === 'hi' ? 'font-hindi' : ''}`} dir={liveGuide ? getLanguageConfig(explanationLanguage).dir : 'ltr'}>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#18253A] dark:text-[#F0D79A]">
                    Practical Example
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#29251F] dark:text-[#F4EFE6]">
                    {(liveGuide ?? simpleGuide).practicalExample}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      )}

      {/* H. KEY LESSON */}
      {simpleGuide && (
        <section className="mt-6 rounded-2xl bg-[#18253A] p-6 text-[#FAF7F0] dark:bg-[#0B111A]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F0D79A]">
            <Sparkles className="h-4 w-4" />
            {ui.keyLessonTitle}
          </div>
          <p dir={liveGuide ? getLanguageConfig(explanationLanguage).dir : 'ltr'} className={`mt-2 font-serif-display text-2xl leading-snug ${liveGuide ? getLanguageConfig(explanationLanguage).fontClass : simpleGuide.language === 'hi' ? 'font-hindi text-xl' : ''}`}>
            {(liveGuide ?? simpleGuide).keyTakeaway}
          </p>
        </section>
      )}

      {/* G. DEEPER MEANING & TRADITIONAL COMMENTARY */}
      <section className="mt-6 rounded-2xl border border-[#29251F]/10 bg-white/80 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/80">
        <button
          type="button"
          onClick={() => setDeeperOpen((o) => !o)}
          aria-expanded={deeperOpen}
          className="flex w-full items-center justify-between px-6 py-4 text-left"
        >
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#B58A45]" />
            <span className="font-serif-display text-xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
              {ui.deeperMeaningTitle}
            </span>
          </div>
          <ChevronDown
            className={`h-5 w-5 text-[#B58A45] transition-transform ${deeperOpen ? 'rotate-180' : ''}`}
          />
        </button>

        <AnimatePresence>
          {deeperOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[#29251F]/10 px-6 py-5 dark:border-[#F4EFE6]/10"
            >
              <div className="space-y-6">
                {verse.commentaries.map((comm) => (
                  <article key={comm.id} className="space-y-2 border-b border-[#29251F]/10 pb-5 last:border-b-0 last:pb-0 dark:border-[#F4EFE6]/10">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#B58A45]">{comm.author}</span>
                      <span className="uppercase text-[#665E52] dark:text-[#A9B4C4]">
                        {comm.language} · {comm.license}
                      </span>
                    </div>
                    <p
                      className={`whitespace-pre-line text-sm leading-relaxed text-[#29251F]/90 dark:text-[#F4EFE6]/85 ${
                        comm.language === 'sa' ? 'font-sanskrit' : comm.language === 'hi' ? 'font-hindi' : ''
                      }`}
                    >
                      {comm.text}
                    </p>
                  </article>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* PERSONAL REFLECTION NOTE */}
      <section className="mt-6 rounded-2xl border border-[#29251F]/10 bg-white/80 p-6 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/80">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-serif-display text-xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
            <MessageSquare className="h-4 w-4 text-[#B58A45]" />
            Personal Note
          </h2>
          {noteSaved && (
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Saved to local library
            </span>
          )}
        </div>
        <textarea
          rows={3}
          value={noteDraft}
          onChange={(e) => setNoteDraft(e.target.value)}
          placeholder="Write your personal reflection or takeaway for this verse (stored locally on your device)..."
          className="mt-3 w-full rounded-xl border border-[#29251F]/15 bg-[#FAF7F0] p-3 text-sm text-[#29251F] focus:border-[#B58A45] focus:outline-none dark:border-[#F4EFE6]/15 dark:bg-[#101722] dark:text-[#FAF7F0]"
        />
        <div className="mt-2 flex justify-end">
          <button
            type="button"
            onClick={handleSaveNote}
            className="rounded-xl bg-[#18253A] px-4 py-2 text-xs font-semibold text-[#FAF7F0] hover:bg-[#233554] dark:bg-[#B58A45] dark:text-[#101722]"
          >
            Save Note
          </button>
        </div>
      </section>

      {/* I. RELATED VERSES */}
      <section className="mt-6">
        <h2 className="mb-3 font-serif-display text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
          {ui.relatedVersesTitle}
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {relatedLinks.map((rel) => (
            <Link
              key={`${rel.chapter}.${rel.verse}`}
              to={`/gita/chapter/${rel.chapter}/verse/${rel.verse}`}
              className="rounded-xl border border-[#29251F]/10 bg-white/85 p-4 transition hover:border-[#B58A45] dark:border-[#F4EFE6]/10 dark:bg-[#192332]/85"
            >
              <div className="text-xs font-semibold text-[#B58A45]">
                Chapter {rel.chapter} · Verse {rel.verse}
              </div>
              <div className="mt-1 text-xs text-[#665E52] dark:text-[#A9B4C4]">{rel.reason}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Desktop Prev/Next */}
      <nav
        aria-label="Verse navigation"
        className="mt-10 flex items-center justify-between border-t border-[#29251F]/10 pt-6 dark:border-[#F4EFE6]/10"
      >
        {prevVerse ? (
          <Link
            to={`/gita/chapter/${cnum}/verse/${prevVerse.verse_number}`}
            className="inline-flex items-center gap-2 rounded-xl border border-[#29251F]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#18253A] hover:border-[#B58A45] dark:border-[#F4EFE6]/15 dark:bg-[#192332] dark:text-[#FAF7F0]"
          >
            <ArrowLeft className="h-4 w-4" />
            {ui.previousVerse} ({cnum}.{prevVerse.verse_number})
          </Link>
        ) : cnum > 1 ? (
          <Link
            to={`/chapters/${cnum - 1}`}
            className="inline-flex items-center gap-2 rounded-xl border border-[#29251F]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#18253A] dark:border-[#F4EFE6]/15 dark:bg-[#192332] dark:text-[#FAF7F0]"
          >
            <ArrowLeft className="h-4 w-4" />
            Chapter {cnum - 1}
          </Link>
        ) : (
          <span />
        )}

        {nextVerse ? (
          <Link
            to={`/gita/chapter/${cnum}/verse/${nextVerse.verse_number}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#18253A] px-4 py-2.5 text-xs font-semibold text-[#FAF7F0] hover:bg-[#233554] dark:bg-[#B58A45] dark:text-[#101722]"
          >
            {ui.nextVerse} ({cnum}.{nextVerse.verse_number})
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : cnum < 18 ? (
          <Link
            to={`/gita/chapter/${cnum + 1}/verse/1`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#18253A] px-4 py-2.5 text-xs font-semibold text-[#FAF7F0] dark:bg-[#B58A45] dark:text-[#101722]"
          >
            Chapter {cnum + 1} · Verse 1
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <span />
        )}
      </nav>

      {/* Sticky Mobile Reading Bar */}
      <div className="fixed bottom-3 left-4 right-4 z-30 flex items-center justify-between gap-2 rounded-2xl border border-[#B58A45]/35 bg-[#FAF7F0]/95 p-2 shadow-xl backdrop-blur-md sm:hidden dark:bg-[#101722]/95">
        {prevVerse ? (
          <Link
            to={`/gita/chapter/${cnum}/verse/${prevVerse.verse_number}`}
            className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-[#18253A] dark:text-[#FAF7F0]"
          >
            <ArrowLeft className="h-4 w-4" />
            {cnum}.{prevVerse.verse_number}
          </Link>
        ) : (
          <span className="px-3 py-2 text-xs opacity-40">Start</span>
        )}

        <button
          type="button"
          onClick={() => playVerse(cnum, vnum, verse.sanskrit)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#B58A45] px-4 py-2 text-xs font-semibold text-[#101722]"
        >
          <Volume2 className="h-4 w-4" />
          Recite
        </button>

        {nextVerse ? (
          <Link
            to={`/gita/chapter/${cnum}/verse/${nextVerse.verse_number}`}
            className="inline-flex items-center gap-1 rounded-xl bg-[#18253A] px-3 py-2 text-xs font-semibold text-[#FAF7F0] dark:bg-[#192332]"
          >
            {cnum}.{nextVerse.verse_number}
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <span className="px-3 py-2 text-xs opacity-40">End</span>
        )}
      </div>
    </div>
  );
};
