import React, { useMemo, useState } from 'react';
import { X, Search, CheckCircle2, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { LANGUAGES } from '../../data/languages';
import { useApp } from '../../contexts/AppContext';
import type { LanguageCode } from '../../types/gita';

type TabMode = 'translation' | 'explanation' | 'interface';

export const LanguageModal: React.FC = () => {
  const {
    isLangModalOpen,
    setIsLangModalOpen,
    uiLanguage,
    setUiLanguage,
    translationLanguage,
    setTranslationLanguage,
    explanationLanguage,
    setExplanationLanguage,
  } = useApp();

  const [tab, setTab] = useState<TabMode>('translation');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.nativeName.toLowerCase().includes(q) ||
        l.script.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q)
    );
  }, [query]);

  const activeCode: LanguageCode =
    tab === 'translation'
      ? translationLanguage
      : tab === 'explanation'
        ? explanationLanguage
        : uiLanguage;

  const handleSelect = (code: LanguageCode) => {
    if (tab === 'translation') {
      setTranslationLanguage(code);
      if (code !== 'sa') {
        setExplanationLanguage(code);
      }
    } else if (tab === 'explanation') {
      setExplanationLanguage(code);
    } else {
      setUiLanguage(code);
    }
  };

  return (
    <AnimatePresence>
      {isLangModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setIsLangModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Language Preferences"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#B58A45]/30 bg-[#FAF7F0] shadow-2xl dark:bg-[#101722]"
          >
            <div className="flex items-center justify-between border-b border-[#29251F]/10 px-6 py-4 dark:border-[#F4EFE6]/10">
              <div className="flex items-center gap-2.5">
                <Globe className="h-5 w-5 text-[#B58A45]" />
                <div>
                  <h2 className="font-serif-display text-xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
                    Multilingual Preferences
                  </h2>
                  <p className="text-xs text-[#665E52] dark:text-[#A9B4C4]">
                    Original Sanskrit is always preserved. Configure reading, explanation, and UI languages independently.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsLangModalOpen(false)}
                aria-label="Close language modal"
                className="rounded-lg p-1.5 text-[#665E52] hover:bg-[#F1EBDD] dark:text-[#A9B4C4] dark:hover:bg-[#192332]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-3 gap-2 border-b border-[#29251F]/10 bg-[#F1EBDD]/50 px-6 py-3 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/60">
              {[
                { id: 'translation' as const, label: 'Verse Translation', val: translationLanguage.toUpperCase() },
                { id: 'explanation' as const, label: 'Simple Guide', val: explanationLanguage.toUpperCase() },
                { id: 'interface' as const, label: 'Interface UI', val: uiLanguage.toUpperCase() },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`rounded-xl px-3 py-2 text-left text-xs transition ${
                    tab === t.id
                      ? 'bg-[#18253A] text-[#FAF7F0] shadow-sm dark:bg-[#B58A45] dark:text-[#101722]'
                      : 'bg-[#FAF7F0] text-[#29251F] hover:bg-white dark:bg-[#101722] dark:text-[#F4EFE6]'
                  }`}
                >
                  <div className="font-medium">{t.label}</div>
                  <div className="mt-0.5 text-[10px] opacity-80">Active: {t.val}</div>
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="px-6 pt-4">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#665E52]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search language or script (e.g. Hindi, Assamese, Tamil, Urdu)..."
                  className="w-full rounded-xl border border-[#29251F]/15 bg-white py-2.5 pl-10 pr-4 text-sm text-[#29251F] focus:border-[#B58A45] focus:outline-none dark:border-[#F4EFE6]/15 dark:bg-[#192332] dark:text-[#FAF7F0]"
                />
              </div>
            </div>

            {/* Language list */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="grid gap-2.5 sm:grid-cols-2">
                {filtered.map((lang) => {
                  const selected = activeCode === lang.code;
                  const isVerified = lang.availabilityStatus === 'complete';
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleSelect(lang.code)}
                      className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                        selected
                          ? 'border-[#B58A45] bg-[#B58A45]/12 ring-1 ring-[#B58A45]'
                          : 'border-[#29251F]/10 bg-white/70 hover:border-[#B58A45]/40 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/70'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <div>
                          <span className="font-medium text-[#18253A] dark:text-[#FAF7F0]">
                            {lang.name}
                          </span>
                          <span className="ml-2 text-sm text-[#B58A45]">{lang.nativeName}</span>
                        </div>
                        {lang.dir === 'rtl' && (
                          <span className="rounded bg-[#18253A]/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[#18253A] dark:bg-[#FAF7F0]/15 dark:text-[#FAF7F0]">
                            RTL
                          </span>
                        )}
                      </div>

                      <div className="mt-1.5 flex w-full items-center justify-between text-[11px] text-[#665E52] dark:text-[#A9B4C4]">
                        <span>{lang.script}</span>
                        {isVerified ? (
                          <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {lang.verifiedTranslationCount}/{lang.totalVerses} verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-medium text-[#8E672B] dark:text-[#F0D79A]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Active · Live from English
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#29251F]/10 bg-[#F1EBDD]/50 px-6 py-3 text-xs text-[#665E52] dark:border-[#F4EFE6]/10 dark:bg-[#192332]/60 dark:text-[#A9B4C4]">
              <span>Never fabricated: missing translations display transparent availability status.</span>
              <button
                type="button"
                onClick={() => setIsLangModalOpen(false)}
                className="rounded-lg bg-[#18253A] px-4 py-1.5 font-medium text-[#FAF7F0] dark:bg-[#B58A45] dark:text-[#101722]"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
