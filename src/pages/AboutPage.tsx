import React, { useEffect } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { LANGUAGES } from '../data/languages';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    document.title = 'About, Sources & Content Audit — GitaVerse';
  }, []);

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#29251F]/10 pb-8 dark:border-[#F4EFE6]/10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B58A45]">
          Editorial Integrity & Open Sources
        </span>
        <h1 className="mt-1 font-serif-display text-4xl font-semibold text-[#18253A] sm:text-5xl dark:text-[#FAF7F0]">
          About GitaVerse
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#665E52] dark:text-[#A9B4C4]">
          GitaVerse is a modern, open-access digital library of the Bhagavad Gita built to unite scholarly accuracy with calm, accessible reading.
        </p>
      </div>

      {/* Sources & Licensing */}
      <section className="rounded-2xl border border-[#29251F]/10 bg-white/85 p-7 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/85">
        <div className="flex items-center gap-2 text-[#B58A45]">
          <ShieldCheck className="h-5 w-5" />
          <h2 className="font-serif-display text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
            Verified Content Sources & Licensing
          </h2>
        </div>

        <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#29251F]/90 dark:text-[#F4EFE6]/85">
          <p>
            <strong>Primary Scriptural Dataset:</strong> All 18 chapters, 701 edition-numbered verses (Sanskrit Devanagari, IAST transliteration, word-by-word meanings), verified translations, classical commentaries, and Sanskrit verse audio recitations are sourced from the public-domain{' '}
            <a
              href="https://github.com/gita/gita"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#B58A45] underline"
            >
              gita/gita
            </a>{' '}
            repository, released under <strong>The Unlicense</strong> (public domain).
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-xs text-[#665E52] dark:text-[#A9B4C4]">
            <li><strong>English Translators (701/701 each):</strong> Swami Sivananda, Swami Gambirananda, Swami Adidevananda, Shri Purohit Swami, Dr. S. Sankaranarayan.</li>
            <li><strong>Hindi Translators (701/701 each):</strong> Swami Ramsukhdas, Swami Tejomayananda.</li>
            <li><strong>Traditional Commentaries (701/701 each):</strong> Swami Sivananda (English), Swami Ramsukhdas (Hindi), Swami Chinmayananda (Hindi), Sri Shankaracharya (Sanskrit).</li>
            <li><strong>Sanskrit Audio Recitation:</strong> Public-domain MP3 verse recitations served via jsDelivr CDN from <code>gita/gita/data/verse_recitation</code>.</li>
            <li><strong>Editorial Plain-Language Guides:</strong> Clearly labeled as <em>GitaVerse Editorial Study Guide</em> and strictly separated from authenticated translations and classical commentaries.</li>
          </ul>
        </div>
      </section>

      {/* Content Audit Report */}
      <section id="audit" className="rounded-2xl border border-[#29251F]/10 bg-white/85 p-7 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/85">
        <h2 className="font-serif-display text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
          Content Audit & Language Availability Report
        </h2>
        <p className="mt-2 text-xs text-[#665E52] dark:text-[#A9B4C4]">
          GitaVerse never fabricates translations or audio. Below is the exact audit of verified verse coverage across all 15 prioritized languages.
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#29251F]/15 text-[#665E52] dark:border-[#F4EFE6]/15 dark:text-[#A9B4C4]">
                <th className="py-2.5 pr-4 font-semibold">Language</th>
                <th className="py-2.5 pr-4 font-semibold">Script</th>
                <th className="py-2.5 pr-4 font-semibold">Verified Verses</th>
                <th className="py-2.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#29251F]/10 dark:divide-[#F4EFE6]/10">
              {LANGUAGES.map((l) => (
                <tr key={l.code}>
                  <td className="py-2.5 pr-4 font-medium text-[#18253A] dark:text-[#FAF7F0]">
                    {l.name} ({l.nativeName})
                  </td>
                  <td className="py-2.5 pr-4 text-[#665E52] dark:text-[#A9B4C4]">{l.script}</td>
                  <td className="py-2.5 pr-4 tabular-nums">
                    {l.verifiedTranslationCount} / {l.totalVerses}
                  </td>
                  <td className="py-2.5">
                    {l.availabilityStatus === 'complete' ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Complete & Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#8E672B] dark:text-[#F0D79A]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Active (Live Translation from Verified English)
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
