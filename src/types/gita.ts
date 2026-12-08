export type LanguageCode =
  | 'sa'
  | 'en'
  | 'hi'
  | 'as'
  | 'bn'
  | 'gu'
  | 'mr'
  | 'ta'
  | 'te'
  | 'kn'
  | 'ml'
  | 'pa'
  | 'ne'
  | 'or'
  | 'ur';

export interface LanguageConfig {
  code: LanguageCode;
  name: string;
  nativeName: string;
  script: string;
  dir: 'ltr' | 'rtl';
  fontClass: string;
  verifiedTranslationCount: number;
  verifiedCommentaryCount: number;
  totalVerses: number;
  availabilityStatus: 'complete' | 'live-translated' | 'partial' | 'pending-source';
  sourceNote: string;
}

export interface ChapterMeta {
  chapter_number: number;
  sanskrit_name: string;
  hindi_name: string;
  english_name: string;
  transliterated_name: string;
  name_meaning: string;
  philosophical_topic: string;
  summary_en: string;
  summary_hi: string;
  key_teachings: string[];
  verses_count: number;
  actual_verse_entries: number;
}

export interface VerseTranslation {
  id: number;
  language: string;
  author: string;
  text: string;
  source: string;
  license: string;
  verification_status: 'verified' | 'unverified';
}

export interface VerseCommentary {
  id: number;
  language: string;
  author: string;
  text: string;
  source: string;
  license: string;
  verification_status: 'verified' | 'unverified';
}

export interface SimpleExplanation {
  language: 'en' | 'hi';
  isEditorialGuide: true;
  whatKrishnaSays: string;
  meaning: string;
  whyItMatters: string;
  everydayApplication: string;
  practicalExample: string;
  keyTakeaway: string;
}

export interface VerseData {
  id: string;
  numeric_id: number;
  chapter_number: number;
  verse_number: number;
  verse_order: number;
  sanskrit: string;
  transliteration: string;
  word_meanings: string;
  translations: VerseTranslation[];
  commentaries: VerseCommentary[];
  audio: {
    recitation_url: string;
    recitation_source: string;
    recitation_license: string;
    has_recorded_audio: boolean;
  };
  sources: Array<{
    name: string;
    url: string;
    license: string;
  }>;
  verification_status: 'verified' | 'partial';
  related_verses?: string[];
}

export interface SearchIndexEntry {
  id: string;
  c: number;
  v: number;
  s: string;
  tr: string;
  en: string;
  hi: string;
  wm: string;
}

export interface LifeTopic {
  slug: string;
  title: string;
  sanskritConcept: string;
  description: string;
  iconName: string;
  accentColor: string;
  verses: Array<{
    chapter: number;
    verse: number;
    explanation: string;
  }>;
}

export interface BookmarkItem {
  verseId: string;
  chapter: number;
  verse: number;
  addedAt: string;
  isFavorite?: boolean;
}

export interface ReadingProgress {
  lastRead: {
    chapter: number;
    verse: number;
    timestamp: string;
  } | null;
  readVerses: string[];
  recentVerses: Array<{
    verseId: string;
    chapter: number;
    verse: number;
    timestamp: string;
  }>;
}
