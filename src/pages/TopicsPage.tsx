import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { LIFE_TOPICS } from '../data/topics';

export const TopicsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const activeTopic = slug ? LIFE_TOPICS.find((t) => t.slug === slug) : null;

  useEffect(() => {
    document.title = activeTopic
      ? `${activeTopic.title} — Bhagavad Gita Wisdom | GitaVerse`
      : 'Explore by Life Topics — GitaVerse';
  }, [activeTopic]);

  if (activeTopic) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          to="/topics"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#665E52] hover:text-[#B58A45] dark:text-[#A9B4C4]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All 15 Life Topics
        </Link>

        <div className="mt-6 rounded-2xl border border-[#B58A45]/30 bg-white/85 p-8 dark:bg-[#192332]/85">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B58A45]">
            {activeTopic.sanskritConcept}
          </span>
          <h1 className="mt-1 font-serif-display text-4xl font-semibold text-[#18253A] sm:text-5xl dark:text-[#FAF7F0]">
            {activeTopic.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#665E52] dark:text-[#A9B4C4]">
            {activeTopic.description}
          </p>
        </div>

        <div className="mt-8 space-y-4">
          {activeTopic.verses.map((v) => (
            <Link
              key={`${v.chapter}.${v.verse}`}
              to={`/gita/chapter/${v.chapter}/verse/${v.verse}`}
              className="group flex flex-col justify-between gap-3 rounded-2xl border border-[#29251F]/10 bg-white/85 p-6 transition hover:border-[#B58A45] sm:flex-row sm:items-center dark:border-[#F4EFE6]/10 dark:bg-[#192332]/80"
            >
              <div className="space-y-1.5">
                <span className="rounded-md bg-[#18253A] px-2.5 py-0.5 text-xs font-semibold text-[#F0D79A] dark:bg-[#B58A45] dark:text-[#101722]">
                  Chapter {v.chapter} · Verse {v.verse}
                </span>
                <p className="text-sm leading-relaxed text-[#29251F] dark:text-[#F4EFE6]">
                  {v.explanation}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#B58A45]">
                Open Verse <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 border-b border-[#29251F]/10 pb-8 dark:border-[#F4EFE6]/10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B58A45]">
          Thematic Index
        </span>
        <h1 className="mt-1 font-serif-display text-4xl font-semibold text-[#18253A] sm:text-5xl dark:text-[#FAF7F0]">
          Explore by Life Topics
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#665E52] dark:text-[#A9B4C4]">
          Direct pathways into the Bhagavad Gita for everyday challenges—from managing anger and overcoming fear to purposeful work and inner stillness.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {LIFE_TOPICS.map((topic) => (
          <Link
            key={topic.slug}
            to={`/topics/${topic.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-[#29251F]/10 bg-white/85 p-6 transition hover:-translate-y-0.5 hover:border-[#B58A45] hover:shadow-md dark:border-[#F4EFE6]/10 dark:bg-[#192332]/85"
          >
            <div>
              <div className="flex items-center justify-between">
                <Compass className="h-5 w-5 text-[#B58A45]" />
                <span className="text-xs text-[#665E52] dark:text-[#A9B4C4]">
                  {topic.verses.length} key verses
                </span>
              </div>
              <h2 className="mt-3 font-serif-display text-2xl font-semibold text-[#18253A] dark:text-[#FAF7F0]">
                {topic.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-[#B58A45]">{topic.sanskritConcept}</p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#665E52] dark:text-[#A9B4C4]">
                {topic.description}
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#18253A] group-hover:text-[#B58A45] dark:text-[#FAF7F0]">
              Explore verses <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
