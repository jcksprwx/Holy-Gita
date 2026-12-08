import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Search,
  Globe,
  Sun,
  Moon,
  Menu,
  X,
  Bookmark,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo } from './Logo';
import { useApp } from '../../contexts/AppContext';
import { getLanguageConfig } from '../../data/languages';

export const Header: React.FC = () => {
  const {
    theme,
    toggleTheme,
    ui,
    translationLanguage,
    setIsSearchOpen,
    setIsLangModalOpen,
    bookmarks,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const transLang = getLanguageConfig(translationLanguage);

  const navItems = [
    { to: '/', label: ui.navHome },
    { to: '/chapters', label: ui.navChapters },
    { to: '/gita/chapter/2/verse/47', label: ui.navVerses },
    { to: '/topics', label: ui.navTopics },
    { to: '/languages', label: ui.navLanguages },
    { to: '/about', label: ui.navAbout },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#29251F]/10 bg-[#FAF7F0]/90 backdrop-blur-md transition-colors dark:border-[#F4EFE6]/10 dark:bg-[#101722]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58A45] rounded-lg">
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#18253A] dark:text-[#F0D79A]'
                    : 'text-[#665E52] hover:text-[#18253A] dark:text-[#A9B4C4] dark:hover:text-[#FAF7F0]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-[#B58A45]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Open global search"
            className="inline-flex items-center gap-2 rounded-xl border border-[#29251F]/12 bg-[#F1EBDD]/70 px-2.5 py-2 text-xs font-medium text-[#29251F] transition hover:border-[#B58A45]/50 hover:bg-[#F1EBDD] dark:border-[#F4EFE6]/12 dark:bg-[#192332] dark:text-[#F4EFE6] dark:hover:border-[#D4A85C]/50"
          >
            <Search className="h-4 w-4 text-[#B58A45]" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden rounded bg-[#FAF7F0] px-1.5 py-0.5 text-[10px] text-[#665E52] dark:bg-[#101722] dark:text-[#A9B4C4] xl:inline">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setIsLangModalOpen(true)}
            aria-label="Select languages"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#29251F]/12 bg-[#F1EBDD]/70 px-2.5 py-2 text-xs font-medium text-[#29251F] transition hover:border-[#B58A45]/50 dark:border-[#F4EFE6]/12 dark:bg-[#192332] dark:text-[#F4EFE6]"
          >
            <Globe className="h-4 w-4 text-[#B58A45]" />
            <span className="hidden sm:inline">{transLang.name}</span>
          </button>

          <Link
            to="/library"
            aria-label="Personal Library and Bookmarks"
            className="relative inline-flex items-center gap-1.5 rounded-xl border border-[#29251F]/12 bg-[#F1EBDD]/70 px-2.5 py-2 text-xs font-medium text-[#29251F] transition hover:border-[#B58A45]/50 dark:border-[#F4EFE6]/12 dark:bg-[#192332] dark:text-[#F4EFE6]"
          >
            <Bookmark className="h-4 w-4 text-[#B58A45]" />
            {bookmarks.length > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B58A45] px-1 text-[10px] font-semibold text-white">
                {bookmarks.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#29251F]/12 bg-[#F1EBDD]/70 text-[#29251F] transition hover:border-[#B58A45]/50 dark:border-[#F4EFE6]/12 dark:bg-[#192332] dark:text-[#F0D79A]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#29251F]/12 bg-[#F1EBDD]/70 text-[#29251F] lg:hidden dark:border-[#F4EFE6]/12 dark:bg-[#192332] dark:text-[#F4EFE6]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#29251F]/10 bg-[#FAF7F0] px-4 py-3 lg:hidden dark:border-[#F4EFE6]/10 dark:bg-[#101722]"
          >
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#18253A] text-[#FAF7F0] dark:bg-[#B58A45] dark:text-[#101722]'
                        : 'bg-[#F1EBDD]/60 text-[#29251F] dark:bg-[#192332] dark:text-[#F4EFE6]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/library"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[#F1EBDD]/60 px-3 py-2.5 text-sm font-medium text-[#29251F] dark:bg-[#192332] dark:text-[#F4EFE6]"
              >
                {ui.navBookmarks} ({bookmarks.length})
              </NavLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
