import React, { useState } from 'react';
import { Sparkles, Copy, Check, RefreshCw, MessageSquare, Flame } from 'lucide-react';
import toast from 'react-hot-toast';
import Sidebar from '../components/Sidebar';
import { generateCaption } from '../services/api';

const CATEGORIES = [
  "Friendship", "Travel", "Love", "Nature", "Motivation",
  "College Life", "Festivals", "Selfie", "Birthday", "Family"
];

const TONES = ["Trendy", "Emotional", "Funny", "Professional", "Poetic"];

const CaptionGeneratorPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("Motivation");
  const [selectedTone, setSelectedTone] = useState("Trendy");
  const [customTopic, setCustomTopic] = useState("");
  const [captions, setCaptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const topicToUse = customTopic.trim() || selectedCategory;
      const res = await generateCaption(topicToUse, selectedTone);
      setCaptions(res);
      toast.success(`Generated 5 Telugu captions for "${topicToUse}"!`);
    } catch (e) {
      toast.error("Failed to generate captions.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopySingle = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    toast.success("Caption copied to clipboard!");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="flex h-[calc(100vh-61px)] overflow-hidden bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header */}
          <div className="glass p-6 rounded-2xl border border-white/10 bg-slate-900/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-pink-500/20 text-pink-400 rounded-xl border border-pink-500/30">
                <Sparkles size={28} />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                  AI Telugu Caption Generator
                </h1>
                <p className="text-xs md:text-sm text-gray-400">
                  Generate engaging Telugu social media captions with emojis and trending hashtags
                </p>
              </div>
            </div>
          </div>

          {/* Configuration Form */}
          <div className="glass p-6 rounded-2xl border border-white/10 bg-slate-900/40 space-y-5">
            {/* Categories */}
            <div>
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-2">
                1. Select Caption Category (10 Categories)
              </label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setSelectedCategory(cat); setCustomTopic(""); }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      selectedCategory === cat && !customTopic
                        ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-md shadow-pink-600/30'
                        : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Topic optional input */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-2">
                  Or Enter Specific Subject / Keywords (Optional)
                </label>
                <input
                  type="text"
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  placeholder="e.g. Rainy evening coffee, Royal Enfield ride..."
                  className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-2">
                  2. Select Tone / Vibe
                </label>
                <div className="flex flex-wrap gap-2">
                  {TONES.map((tone) => (
                    <button
                      key={tone}
                      onClick={() => setSelectedTone(tone)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        selectedTone === tone
                          ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                          : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white'
                      }`}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-medium px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 transition-all shadow-lg shadow-pink-600/30"
              >
                {loading ? (
                  <RefreshCw size={16} className="animate-spin" />
                ) : (
                  <Sparkles size={16} />
                )}
                <span>{loading ? 'Generating Captions...' : 'Generate 5 Captions'}</span>
              </button>
            </div>
          </div>

          {/* Generated Captions List */}
          <div className="space-y-4">
            <div className="flex justify-between items-center px-1">
              <h3 className="text-base font-semibold text-gray-200 flex items-center gap-2">
                <MessageSquare size={18} className="text-pink-400" /> Generated Social Media Captions
              </h3>
              {captions.length > 0 && (
                <span className="text-xs text-pink-400 font-mono bg-pink-500/10 border border-pink-500/20 px-2.5 py-1 rounded-full">
                  5 Captions Ready
                </span>
              )}
            </div>

            {loading ? (
              <div className="glass p-12 rounded-2xl border border-white/10 text-center space-y-3">
                <div className="w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-sm text-gray-400">Crafting engaging Telugu captions with emojis & hashtags...</p>
              </div>
            ) : captions.length > 0 ? (
              <div className="grid grid-cols-1 gap-3">
                {captions.map((caption, idx) => (
                  <div 
                    key={idx}
                    className="glass p-5 rounded-2xl border border-white/10 hover:border-pink-500/30 bg-slate-900/60 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                  >
                    <div className="flex gap-3">
                      <span className="text-xs font-bold text-pink-400 bg-pink-500/10 px-2.5 py-1 rounded-lg h-fit font-mono shrink-0">
                        #{idx + 1}
                      </span>
                      <p className="text-base text-white font-telugu leading-relaxed">{caption}</p>
                    </div>

                    <button
                      onClick={() => handleCopySingle(caption, idx)}
                      className="shrink-0 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white px-4 py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 border border-white/10 transition-all"
                    >
                      {copiedIndex === idx ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                      <span>{copiedIndex === idx ? 'Copied' : 'Copy Caption'}</span>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass p-10 rounded-2xl border border-white/10 text-center space-y-2">
                <p className="text-gray-400 text-sm">Select a category above and click "Generate 5 Captions"</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CaptionGeneratorPage;
