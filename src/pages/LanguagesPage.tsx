import React, { useEffect } from 'react';
import { CheckCircle2, Globe } from 'lucide-react';
import { LANGUAGES } from '../data/languages';
import { useApp } from '../contexts/AppContext';

export const LanguagesPage: React.FC = () => {
  const {
    uiLanguage,
    setUiLanguage,
    translationLanguage,
    setTranslationLanguage,
    explanationLanguage,
    setExplanationLanguage,
  } = useApp();

  useEffect(() => {
    document.title = 'Languages & Script Coverage — GitaVerse';
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 border-b border-[#29251F]/10 pb-8 dark:border-[#F4EFE6]/10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B58A45]">
          Multilingual System
        </span>
        <h1 className="mt-1 font-serif-display text-4xl font-semibold text-[#18253A] sm:text-5xl dark:text-[#FAF7F0]">
          Languages & Verified Coverage
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#665E52] dark:text-[#A9B4C4]">
          GitaVerse is engineered so new languages can be added cleanly without rewriting the app. We strictly verify every translation and never fabricate missing texts.
        </p>
      </div>

      {/* Independent selectors */}
      <div className="mb-10 grid gap-4 rounded-2xl border border-[#B58A45]/30 bg-[#F1EBDD]/65 p-6 md:grid-cols-3 dark:bg-[#192332]/80">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#B58A45]">
            Interface Language
          </label>
          <select
            value={uiLanguage}
            onChange={(e) => setUiLanguage(e.target.value as typeof uiLanguage)}
            className="mt-2 w-full rounded-xl border border-[#29251F]/15 bg-white px-3 py-2.5 text-sm dark:border-[#F4EFE6]/15 dark:bg-[#101722]"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name} ({l.nativeName}) {l.dir === 'rtl' ? '· RTL' : ''}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#B58A45]">
            Verse Translation Language
          </label>
          <select
            value={translationLanguage}
            onChange={(e) => setTranslationLanguage(e.target.value as typeof translationLanguage)}
            className="mt-2 w-full rounded-xl border border-[#29251F]/15 bg-white px-3 py-2.5 text-sm dark:border-[#F4EFE6]/15 dark:bg-[#101722]"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name} ({l.availabilityStatus === 'complete' ? `${l.verifiedTranslationCount}/${l.totalVerses} Verified` : 'Active · Live from English'})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#B58A45]">
            Simple Explanation Language
          </label>
          <select
            value={explanationLanguage}
            onChange={(e) => setExplanationLanguage(e.target.value as typeof explanationLanguage)}
            className="mt-2 w-full rounded-xl border border-[#29251F]/15 bg-white px-3 py-2.5 text-sm dark:border-[#F4EFE6]/15 dark:bg-[#101722]"
          >
            <option value="en">English (Editorial Study Guide)</option>
            <option value="hi">Hindi / हिन्दी (Editorial Study Guide)</option>
          </select>
        </div>
      </div>

      {/* 15 languages grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LANGUAGES.map((lang) => (
          <div
            key={lang.code}
            className="flex flex-col justify-between rounded-2xl border border-[#29251F]/10 bg-white/85 p-5 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/85"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[#B58A45]" />
                  <h2 className="font-serif-display text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
                    {lang.name}
                  </h2>
                </div>
                {lang.dir === 'rtl' && (
                  <span className="rounded bg-[#18253A] px-2 py-0.5 text-[10px] font-semibold text-[#F0D79A]">
                    RTL Supported
                  </span>
                )}
              </div>
              <p className="mt-1 text-lg text-[#B58A45]">{lang.nativeName}</p>
              <p className="mt-1 text-xs text-[#665E52] dark:text-[#A9B4C4]">
                Script: {lang.script} · Code: <code>{lang.code}</code>
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#29251F]/85 dark:text-[#F4EFE6]/80">
                {lang.sourceNote}
              </p>
            </div>

            <div className="mt-4 border-t border-[#29251F]/10 pt-3 dark:border-[#F4EFE6]/10">
              {lang.availabilityStatus === 'complete' ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  {lang.verifiedTranslationCount} / {lang.totalVerses} Verses Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E672B] dark:text-[#F0D79A]">
                  <CheckCircle2 className="h-4 w-4" />
                  Active · Live Translation from English
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
