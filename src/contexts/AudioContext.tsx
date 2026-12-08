import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import { fetchChapterVerses } from '../services/gitaService';

export interface AudioTrack {
  chapter: number;
  verse: number;
  url: string;
  sanskritSnippet?: string;
}

interface AudioContextValue {
  currentTrack: AudioTrack | null;
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
  currentTime: number;
  duration: number;
  playbackRate: number;
  volume: number;
  repeatVerse: boolean;
  autoplayChapter: boolean;
  audioSourceType: 'recorded' | 'tts';

  playVerse: (chapter: number, verse: number, sanskritSnippet?: string) => void;
  speakTranslationTTS: (text: string, lang: string, chapter: number, verse: number) => void;
  togglePlayPause: () => void;
  stopAudio: () => void;
  seek: (time: number) => void;
  setPlaybackRate: (rate: number) => void;
  setVolume: (vol: number) => void;
  setRepeatVerse: (repeat: boolean) => void;
  setAutoplayChapter: (auto: boolean) => void;
  playNextVerse: () => void;
  playPrevVerse: () => void;
}

const AudioCtx = createContext<AudioContextValue | null>(null);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRateState] = useState(1);
  const [volume, setVolumeState] = useState(0.9);
  const [repeatVerse, setRepeatVerse] = useState(false);
  const [autoplayChapter, setAutoplayChapter] = useState(true);
  const [audioSourceType, setAudioSourceType] = useState<'recorded' | 'tts'>('recorded');

  const repeatRef = useRef(repeatVerse);
  const autoplayRef = useRef(autoplayChapter);
  const trackRef = useRef(currentTrack);

  useEffect(() => {
    repeatRef.current = repeatVerse;
  }, [repeatVerse]);

  useEffect(() => {
    autoplayRef.current = autoplayChapter;
  }, [autoplayChapter]);

  useEffect(() => {
    trackRef.current = currentTrack;
  }, [currentTrack]);

  const playVerse = useCallback((chapter: number, verse: number, sanskritSnippet?: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    const url = `https://cdn.jsdelivr.net/gh/gita/gita@main/data/verse_recitation/${chapter}/${verse}.mp3`;
    const audio = audioRef.current;
    if (!audio) return;

    setAudioSourceType('recorded');
    setError(null);
    setIsLoading(true);
    setCurrentTrack({ chapter, verse, url, sanskritSnippet });

    audio.src = url;
    audio.playbackRate = playbackRate;
    audio.volume = volume;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
        setIsPlaying(false);
        setError('Unable to stream recorded recitation right now. Check connection or try browser TTS.');
      });
  }, [playbackRate, volume]);

  const playNextVerse = useCallback(async () => {
    const track = trackRef.current;
    if (!track) return;
    try {
      const verses = await fetchChapterVerses(track.chapter);
      const idx = verses.findIndex((v) => v.verse_number === track.verse);
      if (idx >= 0 && idx + 1 < verses.length) {
        const nextV = verses[idx + 1];
        playVerse(track.chapter, nextV.verse_number, nextV.sanskrit);
      } else {
        setIsPlaying(false);
      }
    } catch {
      setIsPlaying(false);
    }
  }, [playVerse]);

  const playPrevVerse = useCallback(async () => {
    const track = trackRef.current;
    if (!track) return;
    try {
      const verses = await fetchChapterVerses(track.chapter);
      const idx = verses.findIndex((v) => v.verse_number === track.verse);
      if (idx > 0) {
        const prevV = verses[idx - 1];
        playVerse(track.chapter, prevV.verse_number, prevV.sanskrit);
      }
    } catch {
      // ignore
    }
  }, [playVerse]);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audioRef.current = audio;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMeta = () => setDuration(audio.duration || 0);
    const onEnded = () => {
      if (repeatRef.current) {
        audio.currentTime = 0;
        audio.play().catch(() => setIsPlaying(false));
      } else if (autoplayRef.current) {
        playNextVerse();
      } else {
        setIsPlaying(false);
      }
    };
    const onError = () => {
      setIsLoading(false);
      setIsPlaying(false);
      setError('Recorded audio unavailable for this verse.');
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMeta);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMeta);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, [playNextVerse]);

  const speakTranslationTTS = useCallback(
    (text: string, lang: string, chapter: number, verse: number) => {
      if (!('speechSynthesis' in window)) {
        setError('Browser text-to-speech is not supported in this browser.');
        return;
      }
      audioRef.current?.pause();
      window.speechSynthesis.cancel();
      setAudioSourceType('tts');
      setError(null);
      setCurrentTrack({ chapter, verse, url: 'tts://synthetic', sanskritSnippet: text.slice(0, 60) });

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'sa' ? 'hi-IN' : 'en-US';
      utterance.rate = playbackRate;
      utterance.volume = volume;
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => {
        setIsPlaying(false);
        setError('Synthetic speech playback failed.');
      };
      window.speechSynthesis.speak(utterance);
    },
    [playbackRate, volume]
  );

  const togglePlayPause = useCallback(() => {
    if (audioSourceType === 'tts') {
      if ('speechSynthesis' in window) {
        if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
          window.speechSynthesis.pause();
          setIsPlaying(false);
        } else if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
          setIsPlaying(true);
        }
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [audioSourceType, currentTrack, isPlaying]);

  const stopAudio = useCallback(() => {
    audioRef.current?.pause();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsPlaying(false);
    setCurrentTrack(null);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio || audioSourceType === 'tts') return;
    audio.currentTime = time;
    setCurrentTime(time);
  }, [audioSourceType]);

  const setPlaybackRate = useCallback((rate: number) => {
    setPlaybackRateState(rate);
    if (audioRef.current) audioRef.current.playbackRate = rate;
  }, []);

  const setVolume = useCallback((vol: number) => {
    setVolumeState(vol);
    if (audioRef.current) audioRef.current.volume = vol;
  }, []);

  return (
    <AudioCtx.Provider
      value={{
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
        playVerse,
        speakTranslationTTS,
        togglePlayPause,
        stopAudio,
        seek,
        setPlaybackRate,
        setVolume,
        setRepeatVerse,
        setAutoplayChapter,
        playNextVerse,
        playPrevVerse,
      }}
    >
      {children}
    </AudioCtx.Provider>
  );
};

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error('useAudio must be used inside AudioProvider');
  return ctx;
}
