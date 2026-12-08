import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Heart, MessageSquare, Clock, ArrowRight, Trash2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export const LibraryPage: React.FC = () => {
  const { bookmarks, toggleBookmark, notes, saveNote, progress } = useApp();

  useEffect(() => {
    document.title = 'Personal Library & Bookmarks — GitaVerse';
  }, []);

  const noteEntries = Object.entries(notes);
  const pct = Math.round((progress.readVerses.length / 701) * 100);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 border-b border-[#29251F]/10 pb-8 dark:border-[#F4EFE6]/10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B58A45]">
          Local-First Personal Study
        </span>
        <h1 className="mt-1 font-serif-display text-4xl font-semibold text-[#18253A] sm:text-5xl dark:text-[#FAF7F0]">
          Your Personal Gita Library
        </h1>
        <p className="mt-2 text-sm text-[#665E52] dark:text-[#A9B4C4]">
          Saved locally on your device—no account required.
        </p>
      </div>

      {/* Overall progress */}
      <div className="mb-10 rounded-2xl border border-[#B58A45]/30 bg-[#F1EBDD]/70 p-6 dark:bg-[#192332]/85">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif-display text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
              Overall Reading Progress
            </h2>
            <p className="text-xs text-[#665E52] dark:text-[#A9B4C4]">
              {progress.readVerses.length} of 701 verses read ({pct}%)
            </p>
          </div>
          {progress.lastRead && (
            <Link
              to={`/gita/chapter/${progress.lastRead.chapter}/verse/${progress.lastRead.verse}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#18253A] px-4 py-2 text-xs font-semibold text-[#FAF7F0] dark:bg-[#B58A45] dark:text-[#101722]"
            >
              Resume {progress.lastRead.chapter}.{progress.lastRead.verse}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white dark:bg-[#101722]">
          <div className="h-full rounded-full bg-[#B58A45]" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Bookmarks & Favorites */}
        <section className="rounded-2xl border border-[#29251F]/10 bg-white/85 p-6 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/85">
          <h2 className="flex items-center gap-2 font-serif-display text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
            <Bookmark className="h-5 w-5 text-[#B58A45]" />
            Bookmarks & Favorites ({bookmarks.length})
          </h2>

          {bookmarks.length === 0 ? (
            <p className="mt-4 text-sm text-[#665E52] dark:text-[#A9B4C4]">
              No verses bookmarked yet. Click the bookmark or heart icon on any verse to save it here.
            </p>
          ) : (
            <div className="mt-4 space-y-2.5">
              {bookmarks.map((b) => (
                <div
                  key={b.verseId}
                  className="flex items-center justify-between rounded-xl border border-[#29251F]/10 bg-[#FAF7F0] px-4 py-3 dark:border-[#F4EFE6]/10 dark:bg-[#101722]"
                >
                  <Link
                    to={`/gita/chapter/${b.chapter}/verse/${b.verse}`}
                    className="flex items-center gap-2 text-sm font-semibold text-[#18253A] hover:text-[#B58A45] dark:text-[#FAF7F0]"
                  >
                    {b.isFavorite && <Heart className="h-4 w-4 text-rose-500" fill="currentColor" />}
                    Chapter {b.chapter} · Verse {b.verse}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(b.chapter, b.verse)}
                    aria-label={`Remove bookmark ${b.verseId}`}
                    className="rounded-lg p-1.5 text-[#665E52] hover:text-rose-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Personal Notes */}
        <section className="rounded-2xl border border-[#29251F]/10 bg-white/85 p-6 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/85">
          <h2 className="flex items-center gap-2 font-serif-display text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
            <MessageSquare className="h-5 w-5 text-[#B58A45]" />
            Personal Notes ({noteEntries.length})
          </h2>

          {noteEntries.length === 0 ? (
            <p className="mt-4 text-sm text-[#665E52] dark:text-[#A9B4C4]">
              No personal reflections saved yet. Open any verse and write a note in the Personal Note box.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {noteEntries.map(([vid, text]) => {
                const match = vid.match(/^BG(\d+)\.(\d+)$/);
                const ch = match ? Number(match[1]) : 1;
                const vs = match ? Number(match[2]) : 1;
                return (
                  <div
                    key={vid}
                    className="rounded-xl border border-[#29251F]/10 bg-[#FAF7F0] p-4 dark:border-[#F4EFE6]/10 dark:bg-[#101722]"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        to={`/gita/chapter/${ch}/verse/${vs}`}
                        className="text-xs font-semibold text-[#B58A45] hover:underline"
                      >
                        Chapter {ch} · Verse {vs}
                      </Link>
                      <button
                        type="button"
                        onClick={() => saveNote(vid, '')}
                        aria-label={`Delete note for ${vid}`}
                        className="text-xs text-[#665E52] hover:text-rose-500"
                      >
                        Delete
                      </button>
                    </div>
                    <p className="mt-1.5 text-sm text-[#29251F] dark:text-[#F4EFE6]">{text}</p>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Recently Viewed */}
      <section className="mt-8 rounded-2xl border border-[#29251F]/10 bg-white/85 p-6 dark:border-[#F4EFE6]/10 dark:bg-[#192332]/85">
        <h2 className="flex items-center gap-2 font-serif-display text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
          <Clock className="h-5 w-5 text-[#B58A45]" />
          Recently Viewed Verses
        </h2>
        {progress.recentVerses.length === 0 ? (
          <p className="mt-3 text-sm text-[#665E52] dark:text-[#A9B4C4]">
            Your reading history will appear here as you explore chapters and verses.
          </p>
        ) : (
          <div className="mt-4 flex flex-wrap gap-2">
            {progress.recentVerses.map((r) => (
              <Link
                key={r.verseId}
                to={`/gita/chapter/${r.chapter}/verse/${r.verse}`}
                className="rounded-xl border border-[#29251F]/12 bg-[#FAF7F0] px-3.5 py-2 text-xs font-medium text-[#18253A] hover:border-[#B58A45] dark:border-[#F4EFE6]/12 dark:bg-[#101722] dark:text-[#FAF7F0]"
              >
                BG {r.chapter}.{r.verse}
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
