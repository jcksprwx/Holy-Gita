import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#29251F]/10 bg-[#F1EBDD]/70 py-14 text-sm text-[#665E52] dark:border-[#F4EFE6]/10 dark:bg-[#0B111A] dark:text-[#A9B4C4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3 md:col-span-2">
            <Logo />
            <p className="max-w-md leading-relaxed">
              <strong className="font-medium text-[#29251F] dark:text-[#F4EFE6]">
                Ancient Wisdom. Infinite Understanding.
              </strong>{' '}
              A curated, multilingual digital library of the complete Bhagavad Gita — honoring classical Sanskrit scholarship while making every verse approachable for modern life.
            </p>
            <p className="text-xs opacity-80">
              Verified verses, translations, and audio recitations sourced from the public-domain{' '}
              <a
                href="https://github.com/gita/gita"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-[#B58A45]/60 hover:text-[#B58A45]"
              >
                gita/gita
              </a>{' '}
              archive (The Unlicense). Editorial plain-language guides are clearly labeled separately.
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-serif-display text-base font-semibold text-[#18253A] dark:text-[#FAF7F0]">
              Explore
            </h3>
            <ul className="space-y-2">
              <li><Link to="/chapters" className="hover:text-[#B58A45]">All 18 Chapters</Link></li>
              <li><Link to="/topics" className="hover:text-[#B58A45]">Life Topics</Link></li>
              <li><Link to="/gita/chapter/2/verse/47" className="hover:text-[#B58A45]">Chapter 2 · Verse 47</Link></li>
              <li><Link to="/library" className="hover:text-[#B58A45]">Bookmarks & Notes</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-serif-display text-base font-semibold text-[#18253A] dark:text-[#FAF7F0]">
              Transparency
            </h3>
            <ul className="space-y-2">
              <li><Link to="/languages" className="hover:text-[#B58A45]">Language Coverage</Link></li>
              <li><Link to="/about" className="hover:text-[#B58A45]">About & Sources</Link></li>
              <li><Link to="/about#audit" className="hover:text-[#B58A45]">Content Audit Report</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#29251F]/10 pt-6 text-xs sm:flex-row dark:border-[#F4EFE6]/10">
          <span>
            © {new Date().getFullYear()} GitaVerse · Design and provided by{' '}
            <strong className="font-semibold text-[#18253A] dark:text-[#FAF7F0]">Rituraj</strong>
          </span>
          <span className="font-sanskrit text-sm text-[#B58A45]">योगः कर्मसु कौशलम्</span>
        </div>
      </div>
    </footer>
  );
};
