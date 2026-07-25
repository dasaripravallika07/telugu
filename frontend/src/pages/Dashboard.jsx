import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Languages, Type, Mic, CheckSquare, Sparkles, 
  Quote, History, BookOpen, ArrowRight, Activity
} from 'lucide-react';
import toast from 'react-hot-toast';
import Sidebar from '../components/Sidebar';
import { translateText, getHistory, getDailyWord } from '../services/api';

const StickerIcon = ({ icon: Icon, colorHex, bgColorHex }) => (
  <div 
    className="w-10 h-10 rounded-[var(--radius-lg)] flex items-center justify-center mb-4"
    style={{ backgroundColor: bgColorHex, color: colorHex }}
  >
    <Icon size={20} />
  </div>
);

const Dashboard = () => {
  const [history, setHistory] = useState([]);
  const [quickInput, setQuickInput] = useState('');
  const [quickOutput, setQuickOutput] = useState('');
  const [quickLoading, setQuickLoading] = useState(false);
  const [dailyWordData, setDailyWordData] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    const historyData = await getHistory();
    setHistory(historyData);
    const word = await getDailyWord();
    setDailyWordData(word);
  };

  const handleQuickTranslate = async () => {
    if (!quickInput.trim()) return;
    setQuickLoading(true);
    try {
      const res = await translateText(quickInput);
      setQuickOutput(res);
      fetchDashboardData();
    } catch (e) {
      toast.error("Translation error.");
    } finally {
      setQuickLoading(false);
    }
  };

  const featureCards = [
    { title: "Translation", desc: "Auto-detect & convert text between English and Telugu.", path: "/translation", icon: Languages, color: "#ffffff", bg: "#0075de" }, // Primary Blue
    { title: "Transliteration", desc: "Convert English-typed phonetic text to native Telugu script.", path: "/transliteration", icon: Type, color: "#ffffff", bg: "#dd5b00" }, // Orange
    { title: "Voice Assistant", desc: "Speech recognition & transcript actions in Telugu.", path: "/voice", icon: Mic, color: "#000000", bg: "#62aef0" }, // Sky
    { title: "Grammar Correction", desc: "Fix spelling, grammar, and verb inflections instantly.", path: "/grammar", icon: CheckSquare, color: "#ffffff", bg: "#2a9d99" }, // Teal
    { title: "AI Captions", desc: "Generate social media captions across 10 categories.", path: "/caption", icon: Sparkles, color: "#793400", bg: "#ff64c8" }, // Pink
    { title: "Quotes & Wisdom", desc: "Explore daily Telugu literary proverbs & inspirational quotes.", path: "/quotes", icon: Quote, color: "#391c57", bg: "#d6b6f6" }, // Purple
  ];

  return (
    <div className="flex h-[calc(100vh-61px)] overflow-hidden bg-[var(--color-canvas-soft)] text-[var(--color-ink)]">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
        <div className="max-w-5xl mx-auto space-y-12 pb-10">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="notion-heading-1 mb-2">Workspace Hub</h1>
              <p className="notion-body-md text-[var(--color-ink-muted)]">
                Welcome back. Here's what's happening today.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/history" className="button-utility">
                <History size={16} className="mr-2" /> Activity ({history.length})
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Quick Live Translation Box (Spans 2 columns) */}
            <div className="md:col-span-2 feature-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="notion-title flex items-center gap-2">
                    <Activity size={18} /> Quick Translator
                  </span>
                  <span className="notion-eyebrow text-[var(--color-ink-muted)]">English ↔ Telugu</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <textarea
                    value={quickInput}
                    onChange={(e) => setQuickInput(e.target.value)}
                    placeholder="Enter text to translate..."
                    className="text-input h-32 resize-none font-telugu"
                  />
                  <div className="h-32 bg-[var(--color-canvas-soft)] border border-[var(--color-hairline)] rounded-[var(--radius-xs)] p-3 text-[15px] overflow-y-auto font-telugu text-[var(--color-ink-secondary)]">
                    {quickLoading ? "Translating..." : quickOutput || <span className="text-[var(--color-ink-faint)] italic">Output will appear here...</span>}
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleQuickTranslate}
                  disabled={quickLoading || !quickInput.trim()}
                  className="button-utility bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-active)] disabled:opacity-50 border-transparent"
                >
                  {quickLoading ? 'Translating...' : 'Translate'}
                </button>
              </div>
            </div>

            {/* Daily Word Highlight Card */}
            <div className="md:col-span-1 feature-card flex flex-col justify-between bg-[var(--color-secondary)] text-white">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="notion-eyebrow text-[var(--color-accent-sky)] flex items-center gap-1.5 uppercase">
                    <BookOpen size={14} /> Word of the Day
                  </span>
                </div>

                {dailyWordData && (
                  <div className="space-y-3">
                    <h3 className="notion-heading-2 font-telugu text-white">
                      {dailyWordData.telugu_word}
                    </h3>
                    <p className="notion-body-sm text-white/80">
                      {dailyWordData.english_meaning}
                    </p>
                    <p className="notion-caption text-white/60 italic font-telugu pt-2 border-t border-white/10">
                      "{dailyWordData.example}"
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* AI Features Grid */}
          <div className="space-y-6 pt-6 border-t border-[var(--color-hairline)]">
            <h2 className="notion-heading-2">Tools</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featureCards.map((card, idx) => (
                <Link
                  key={idx}
                  to={card.path}
                  className="feature-card hover:notion-shadow-soft transition-shadow flex flex-col h-full group"
                >
                  <StickerIcon icon={card.icon} colorHex={card.color} bgColorHex={card.bg} />
                  <h3 className="notion-heading-3 mb-2">{card.title}</h3>
                  <p className="notion-body-md text-[var(--color-ink-muted)] flex-1">
                    {card.desc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
