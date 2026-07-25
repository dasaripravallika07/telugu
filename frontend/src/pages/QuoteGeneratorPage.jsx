import React, { useState } from 'react';
import { Quote, Sparkles, Copy, Check, Volume2, Share2, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import Sidebar from '../components/Sidebar';
import { TELUGU_QUOTES } from '../services/aiEngine';

const QuoteGeneratorPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [quotesList, setQuotesList] = useState(TELUGU_QUOTES);
  const [copiedId, setCopiedId] = useState(null);

  const categories = ['All', 'Motivation', 'Wisdom', 'Cinema', 'Literature', 'Life'];

  const filteredQuotes = quotesList.filter(q => 
    activeCategory === 'All' || q.category.toLowerCase() === activeCategory.toLowerCase()
  );

  const handleCopy = (quoteObj) => {
    const textToCopy = `"${quoteObj.quote}"\n- ${quoteObj.translation} (${quoteObj.author})`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(quoteObj.id);
    toast.success("Quote copied!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeak = (text) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'te-IN';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
    toast.success("Playing quote audio...");
  };

  return (
    <div className="flex h-[calc(100vh-61px)] overflow-hidden bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header */}
          <div className="glass p-6 rounded-2xl border border-white/10 bg-slate-900/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
                <Quote size={28} />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                  Telugu Quotes & Wisdom (తెలుగు సూక్తులు)
                </h1>
                <p className="text-xs md:text-sm text-gray-400">
                  Curated Telugu literary quotes, cinema inspiration, and motivational proverbs
                </p>
              </div>
            </div>
          </div>

          {/* Category Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
            <span className="text-xs text-gray-400 shrink-0 flex items-center gap-1 font-medium">
              <Sparkles size={13} className="text-amber-400" /> Categories:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Quote Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredQuotes.map((q) => (
              <div 
                key={q.id}
                className="glass p-6 rounded-2xl border border-white/10 hover:border-amber-500/30 bg-gradient-to-br from-slate-900/90 to-amber-950/20 transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 rounded">
                      {q.category}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">
                      {q.author}
                    </span>
                  </div>

                  <p className="text-lg font-bold text-white font-telugu leading-relaxed">
                    "{q.quote}"
                  </p>
                  <p className="text-xs text-gray-300 italic mt-2">
                    {q.translation}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-white/10">
                  <button
                    onClick={() => handleSpeak(q.quote)}
                    className="p-2 text-gray-400 hover:text-white transition-colors flex items-center gap-1.5 text-xs"
                  >
                    <Volume2 size={16} /> Listen
                  </button>

                  <button
                    onClick={() => handleCopy(q)}
                    className="bg-white/10 hover:bg-white/20 text-white px-3.5 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition-all"
                  >
                    {copiedId === q.id ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    <span>{copiedId === q.id ? 'Copied' : 'Copy Quote'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default QuoteGeneratorPage;
