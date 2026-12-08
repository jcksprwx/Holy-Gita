import type { LanguageCode } from '../types/gita';

export interface UIStrings {
  navHome: string;
  navChapters: string;
  navVerses: string;
  navTopics: string;
  navLanguages: string;
  navAbout: string;
  navBookmarks: string;
  searchPlaceholder: string;
  beginReading: string;
  exploreChapters: string;
  continueReading: string;
  verseOfTheDay: string;
  chaptersLabel: string;
  versesLabel: string;
  simpleExplanationTitle: string;
  deeperMeaningTitle: string;
  wordByWordTitle: string;
  transliterationTitle: string;
  translationTitle: string;
  keyLessonTitle: string;
  relatedVersesTitle: string;
  previousVerse: string;
  nextVerse: string;
}

const EN: UIStrings = {
  navHome: 'Home',
  navChapters: 'Chapters',
  navVerses: 'Explore Verses',
  navTopics: 'Life Topics',
  navLanguages: 'Languages',
  navAbout: 'About',
  navBookmarks: 'Library',
  searchPlaceholder: 'Search verses, Sanskrit, Karma, Dharma...',
  beginReading: 'Begin Reading',
  exploreChapters: 'Explore Chapters',
  continueReading: 'Continue Reading',
  verseOfTheDay: 'Featured Verse of the Day',
  chaptersLabel: 'Chapters',
  versesLabel: 'Verses',
  simpleExplanationTitle: 'Understand This Verse in Simple Language',
  deeperMeaningTitle: 'Deeper Meaning & Traditional Commentary',
  wordByWordTitle: 'Word-by-Word Meaning',
  transliterationTitle: 'IAST Transliteration',
  translationTitle: 'Verified Translation',
  keyLessonTitle: 'Key Lesson',
  relatedVersesTitle: 'Related Verses',
  previousVerse: 'Previous Verse',
  nextVerse: 'Next Verse',
};

const HI: UIStrings = {
  navHome: 'मुख्य पृष्ठ',
  navChapters: 'अध्याय',
  navVerses: 'श्लोक खोजें',
  navTopics: 'जीवन विषय',
  navLanguages: 'भाषाएँ',
  navAbout: 'परिचय',
  navBookmarks: 'मेरा संग्रह',
  searchPlaceholder: 'श्लोक, संस्कृत, कर्म, धर्म खोजें...',
  beginReading: 'पठन आरंभ करें',
  exploreChapters: 'अध्याय देखें',
  continueReading: 'पठन जारी रखें',
  verseOfTheDay: 'आज का विशेष श्लोक',
  chaptersLabel: 'अध्याय',
  versesLabel: 'श्लोक',
  simpleExplanationTitle: 'इस श्लोक को सरल भाषा में समझें',
  deeperMeaningTitle: 'गहन अर्थ एवं पारंपरिक भाष्य',
  wordByWordTitle: 'शब्दार्थ (Word-by-Word)',
  transliterationTitle: 'रोमन लिप्यंतरण (IAST)',
  translationTitle: 'प्रामाणिक अनुवाद',
  keyLessonTitle: 'मुख्य शिक्षा',
  relatedVersesTitle: 'संबंधित श्लोक',
  previousVerse: 'पिछला श्लोक',
  nextVerse: 'अगला श्लोक',
};

const SA: UIStrings = {
  navHome: 'गृहम्',
  navChapters: 'अध्यायाः',
  navVerses: 'श्लोकाः',
  navTopics: 'विषयाः',
  navLanguages: 'भाषाः',
  navAbout: 'परिचयः',
  navBookmarks: 'सङ्ग्रहः',
  searchPlaceholder: 'श्लोकान् अन्विषतु...',
  beginReading: 'पठनं प्रारभताम्',
  exploreChapters: 'अध्यायान् पश्यतु',
  continueReading: 'पठनम् अनुवर्तताम्',
  verseOfTheDay: 'अद्यतनः श्लोकः',
  chaptersLabel: 'अध्यायाः',
  versesLabel: 'श्लोकाः',
  simpleExplanationTitle: 'सरलभाषया भावार्थः',
  deeperMeaningTitle: 'गूढार्थः भाष्यञ्च',
  wordByWordTitle: 'पदार्थः',
  transliterationTitle: 'लिप्यन्तरणम् (IAST)',
  translationTitle: 'अनुवादः',
  keyLessonTitle: 'मुख्यः उपदेशः',
  relatedVersesTitle: 'सम्बद्धाः श्लोकाः',
  previousVerse: 'पूर्वश्लोकः',
  nextVerse: 'अग्रिमश्लोकः',
};

const UR: UIStrings = {
  navHome: 'ہوم',
  navChapters: 'ابواب',
  navVerses: 'اشلوک دریافت کریں',
  navTopics: 'زندگی کے موضوعات',
  navLanguages: 'زبانیں',
  navAbout: 'تعارف',
  navBookmarks: 'ذاتی لائبریری',
  searchPlaceholder: 'اشلوک، کرم، دھرم تلاش کریں...',
  beginReading: 'مطالعہ شروع کریں',
  exploreChapters: 'ابواب دیکھیں',
  continueReading: 'مطالعہ جاری رکھیں',
  verseOfTheDay: 'آج کا منتخب اشلوک',
  chaptersLabel: 'ابواب',
  versesLabel: 'اشلوک',
  simpleExplanationTitle: 'اس اشلوک کو آسان زبان میں سمجھیں',
  deeperMeaningTitle: 'گہرا مفہوم اور تشریح',
  wordByWordTitle: 'لفظ بہ لفظ معنی',
  transliterationTitle: 'رومن تلفظ (IAST)',
  translationTitle: 'مستند ترجمہ',
  keyLessonTitle: 'اہم سبق',
  relatedVersesTitle: 'متعلقہ اشلوک',
  previousVerse: 'پچھلا اشلوک',
  nextVerse: 'اگلا اشلوک',
};

const MAP: Partial<Record<LanguageCode, UIStrings>> = {
  en: EN,
  hi: HI,
  sa: SA,
  ur: UR,
};

export function getUIStrings(code: LanguageCode): UIStrings {
  return MAP[code] ?? EN;
}
