import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import TranslationPage from './pages/TranslationPage';
import TransliterationPage from './pages/TransliterationPage';
import VoiceAssistantPage from './pages/VoiceAssistantPage';
import GrammarPage from './pages/GrammarPage';
import CaptionPage from './pages/CaptionPage';
import QuotesPage from './pages/QuotesPage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-[var(--color-canvas-soft)] text-[var(--color-ink)] font-sans selection:bg-[var(--color-primary)] selection:text-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/translation" element={<TranslationPage />} />
            <Route path="/transliteration" element={<TransliterationPage />} />
            <Route path="/voice" element={<VoiceAssistantPage />} />
            <Route path="/grammar" element={<GrammarPage />} />
            <Route path="/caption" element={<CaptionPage />} />
            <Route path="/quotes" element={<QuotesPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
        <Toaster 
          position="bottom-right" 
          toastOptions={{
            style: {
              background: '#fff',
              color: '#000',
              border: '1px solid #e6e6e6',
              borderRadius: '8px'
            }
          }} 
        />
      </div>
    </Router>
  );
}

export default App;
