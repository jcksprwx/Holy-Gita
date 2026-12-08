import React from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Volume2,
  X,
  ListMusic,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAudio } from '../../contexts/AudioContext';

function formatTime(sec: number): string {
  if (!sec || Number.isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export const MiniAudioPlayer: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    isLoading,
    error,
    currentTime,
    duration,
    playbackRate,
    volume,
    repeatVerse,
    autoplayChapter,
    audioSourceType,
    togglePlayPause,
    stopAudio,
    seek,
    setPlaybackRate,
    setVolume,
    setRepeatVerse,
    setAutoplayChapter,
    playNextVerse,
    playPrevVerse,
  } = useAudio();

  return (
    <AnimatePresence>
      {currentTrack && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#B58A45]/30 bg-[#18253A]/95 text-[#FAF7F0] shadow-2xl backdrop-blur-md dark:bg-[#0B111A]/95"
        >
          <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Track info */}
              <div className="flex min-w-[180px] items-center gap-3">
                <Link
                  to={`/gita/chapter/${currentTrack.chapter}/verse/${currentTrack.verse}`}
                  className="flex flex-col hover:text-[#F0D79A]"
                >
                  <span className="text-xs font-semibold text-[#F0D79A]">
                    Chapter {currentTrack.chapter} · Verse {currentTrack.verse}
                  </span>
                  <span className="text-[11px] text-[#A9B4C4]">
                    {audioSourceType === 'recorded'
                      ? 'Recorded Sanskrit Recitation (Public Domain)'
                      : 'Synthetic Speech (Browser TTS)'}
                  </span>
                </Link>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={playPrevVerse}
                  aria-label="Previous verse audio"
                  className="rounded-lg p-1.5 text-[#FAF7F0]/80 hover:bg-white/10 hover:text-white"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={togglePlayPause}
                  aria-label={isPlaying ? 'Pause recitation' : 'Play recitation'}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B58A45] text-[#101722] transition hover:bg-[#D4A85C]"
                >
                  {isLoading ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#101722] border-t-transparent" />
                  ) : isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4 translate-x-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={playNextVerse}
                  aria-label="Next verse audio"
                  className="rounded-lg p-1.5 text-[#FAF7F0]/80 hover:bg-white/10 hover:text-white"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>

              {/* Progress bar */}
              {audioSourceType === 'recorded' && (
                <div className="hidden flex-1 items-center gap-2 md:flex max-w-md">
                  <span className="w-9 text-right text-[11px] tabular-nums text-[#A9B4C4]">
                    {formatTime(currentTime)}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={(e) => seek(Number(e.target.value))}
                    aria-label="Audio progress"
                    className="h-1.5 flex-1 cursor-pointer accent-[#B58A45]"
                  />
                  <span className="w-9 text-[11px] tabular-nums text-[#A9B4C4]">
                    {formatTime(duration)}
                  </span>
                </div>
              )}

              {/* Extra controls */}
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() =>
                    setPlaybackRate(playbackRate === 1 ? 1.25 : playbackRate === 1.25 ? 0.75 : 1)
                  }
                  className="rounded-md border border-white/15 px-2 py-1 text-[11px] font-medium hover:border-[#B58A45]"
                  title="Playback speed"
                >
                  {playbackRate}x
                </button>

                <button
                  type="button"
                  onClick={() => setRepeatVerse(!repeatVerse)}
                  aria-label="Repeat verse"
                  title="Repeat verse"
                  className={`rounded-lg p-1.5 ${
                    repeatVerse ? 'bg-[#B58A45]/25 text-[#F0D79A]' : 'text-[#A9B4C4] hover:text-white'
                  }`}
                >
                  <Repeat className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setAutoplayChapter(!autoplayChapter)}
                  aria-label="Autoplay chapter"
                  title="Autoplay next verse in chapter"
                  className={`rounded-lg p-1.5 ${
                    autoplayChapter ? 'bg-[#B58A45]/25 text-[#F0D79A]' : 'text-[#A9B4C4] hover:text-white'
                  }`}
                >
                  <ListMusic className="h-4 w-4" />
                </button>

                <div className="hidden items-center gap-1.5 sm:flex">
                  <Volume2 className="h-4 w-4 text-[#A9B4C4]" />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Volume"
                    className="h-1 w-16 cursor-pointer accent-[#B58A45]"
                  />
                </div>

                <button
                  type="button"
                  onClick={stopAudio}
                  aria-label="Close audio player"
                  className="rounded-lg p-1.5 text-[#A9B4C4] hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {error && <p className="mt-1 text-[11px] text-amber-300">{error}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
