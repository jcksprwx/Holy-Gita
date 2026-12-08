import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import { AudioProvider } from './contexts/AudioContext';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { ChaptersPage } from './pages/ChaptersPage';
import { ChapterDetailPage } from './pages/ChapterDetailPage';
import { VerseReaderPage } from './pages/VerseReaderPage';
import { TopicsPage } from './pages/TopicsPage';
import { LanguagesPage } from './pages/LanguagesPage';
import { LibraryPage } from './pages/LibraryPage';
import { AboutPage } from './pages/AboutPage';

export function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AudioProvider>
          <MainLayout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/chapters" element={<ChaptersPage />} />
              <Route path="/chapters/:chapterNumber" element={<ChapterDetailPage />} />
              <Route path="/gita/chapter/:chapterNumber" element={<ChapterDetailPage />} />
              <Route path="/gita/chapter/:chapterNumber/verse/:verseNumber" element={<VerseReaderPage />} />
              <Route path="/topics" element={<TopicsPage />} />
              <Route path="/topics/:slug" element={<TopicsPage />} />
              <Route path="/languages" element={<LanguagesPage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </MainLayout>
        </AudioProvider>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
