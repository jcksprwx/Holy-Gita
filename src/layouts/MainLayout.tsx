import React from 'react';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { LanguageModal } from '../components/common/LanguageModal';
import { SearchModal } from '../components/common/SearchModal';
import { MiniAudioPlayer } from '../components/audio/MiniAudioPlayer';
import { useAudio } from '../contexts/AudioContext';

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentTrack } = useAudio();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F0] text-[#29251F] transition-colors duration-300 dark:bg-[#101722] dark:text-[#F4EFE6]">
      <Header />
      <main className={`flex-1 ${currentTrack ? 'pb-24' : ''}`}>{children}</main>
      <Footer />
      <LanguageModal />
      <SearchModal />
      <MiniAudioPlayer />
    </div>
  );
};
