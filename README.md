# GitaVerse — Ancient Wisdom. Infinite Understanding.

A production-quality, multilingual digital library of the complete Bhagavad Gita built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and PWA offline support.

## Features

- **Complete 18 Chapters & 701 Edition Verses** (traditionally 700, preserving edition-specific numbering)
- **Advanced Verse Reader (`/gita/chapter/:c/verse/:v`)**:
  - Original Sanskrit Devanagari (`Noto Serif Devanagari`)
  - IAST Roman Transliteration
  - Parsed Word-by-Word Sanskrit Meanings
  - Multiple Verified Translations (5 English translators, 2 Hindi translators)
  - **"Understand This Verse in Simple Language"** — clearly labeled Editorial Study Guide (English & Hindi) distinct from authenticated translations
  - Expandable Traditional Commentaries (Swami Sivananda, Swami Ramsukhdas, Swami Chinmayananda, Sri Shankaracharya)
  - Related Verses, Personal Notes, Bookmarks, Favorites, Share, Copy, and Download Verse Card Image (PNG)
- **Multilingual Architecture (15 Prioritized Scripts)**:
  - Independent configuration of Interface Language, Verse Translation Language, and Explanation Language
  - RTL layout support (Urdu)
  - Transparent content availability tracking (never fabricates missing translations)
- **Global Search (`Cmd/Ctrl + K`)**: Search by chapter/verse (`2.47`), Sanskrit, transliteration, English, Hindi, or concepts, with search history and chapter filters
- **15 Life Topics**: Practical thematic entry points (Managing Anger, Finding Inner Peace, Overcoming Fear, Understanding Karma, etc.)
- **Audio & Recitation**: Public-domain recorded Sanskrit recitation per verse (`gita/gita`) with persistent mini-player, speed, repeat, autoplay, and clearly labeled optional Browser TTS
- **PWA & Offline Support**: Installable web app with runtime caching for previously read chapters and explicit "Save Chapter Offline" support

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Cloudflare Pages Deployment (`holygita.pages.dev`)

- Build command: `npm run build`
- Build output directory: `dist`
- Live URL: `https://holygita.pages.dev`
- SPA routing: Configured via `public/_redirects` (`/* /index.html 200`)
- Cache headers: Configured via `public/_headers`
- Wrangler config: `wrangler.toml` (`name = "holygita"`)

Deploy directly via Wrangler:
```bash
npm run build
npx wrangler pages deploy dist --project-name=holygita
```

## Content Sourcing, Licensing & Audit

- **Primary Dataset**: [`gita/gita`](https://github.com/gita/gita) — Released under **The Unlicense** (Public Domain).
  - **Sanskrit Original & IAST Transliteration & Word Meanings**: 701 / 701 verses verified.
  - **English Translations**: 701 / 701 verses across 5 translators (Swami Sivananda, Swami Gambirananda, Swami Adidevananda, Shri Purohit Swami, Dr. S. Sankaranarayan).
  - **Hindi Translations**: 701 / 701 verses across 2 translators (Swami Ramsukhdas, Swami Tejomayananda).
  - **Commentaries**: 701 / 701 verses from Swami Sivananda (EN), Swami Ramsukhdas (HI), Swami Chinmayananda (HI), Sri Shankaracharya (SA).
  - **Audio Recitations**: Public-domain verse MP3s from `gita/gita/data/verse_recitation` served via jsDelivr CDN.
- **Pending Open-License Sources**: Assamese (`as`), Bengali (`bn`), Gujarati (`gu`), Marathi (`mr`), Tamil (`ta`), Telugu (`te`), Kannada (`kn`), Malayalam (`ml`), Punjabi (`pa`), Nepali (`ne`), Odia (`or`), and Urdu (`ur`) currently show `0/701` verified translations until verified open-license datasets are imported. GitaVerse never fabricates translations.
