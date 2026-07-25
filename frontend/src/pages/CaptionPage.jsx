import React, { useState } from 'react';
import { Sparkles, Copy, Check, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import Sidebar from '../components/Sidebar';
import { generateCaption } from '../services/api';

const CATEGORIES = [
  "Friendship", "Travel", "Love", "Nature", "Motivation", 
  "College Life", "Festivals", "Selfie", "Birthday", "Family"
];
const TONES = ["Trendy", "Emotional", "Funny", "Professional", "Poetic"];

const CaptionPage = () => {
  const [topic, setTopic] = useState('');
  const [selectedTone, setSelectedTone] = useState('Trendy');
  const [captions, setCaptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast.error("Please enter or select a topic.");
      return;
    }
    setLoading(true);
    setCaptions([]);
    try {
      const result = await generateCaption(topic, selectedTone);
      setCaptions(result);
    } catch (e) {
      toast.error("Failed to generate captions.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    toast.success("Caption copied!");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="flex h-[calc(100vh-61px)] overflow-hidden bg-[var(--color-canvas-soft)] text-[var(--color-ink)]">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
        <div className="max-w-4xl mx-auto space-y-8 pb-10">
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--color-accent-pink)] text-white rounded-[var(--radius-md)]">
              <Sparkles size={24} />
            </div>
            <div>
              <h1 className="notion-heading-2">AI Telugu Caption Generator</h1>
              <p className="notion-body-md text-[var(--color-ink-muted)]">
                Generate engaging Telugu social media captions with emojis and trending hashtags
              </p>
            </div>
          </div>

          <div className="feature-card space-y-6">
            <div>
              <p className="notion-eyebrow text-[var(--color-ink-muted)] uppercase mb-3">1. Select Caption Category</p>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setTopic(cat)}
                    className={`button-utility ${topic === cat ? 'bg-[var(--color-accent-pink)] text-white border-[var(--color-accent-pink)] hover:bg-[var(--color-accent-pink)]' : ''}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="notion-eyebrow text-[var(--color-ink-muted)] uppercase mb-3">Or enter specific subject (optional)</p>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Rainy evening coffee..."
                  className="text-input w-full"
                />
              </div>

              <div>
                <p className="notion-eyebrow text-[var(--color-ink-muted)] uppercase mb-3">2. Select Tone / Vibe</p>
                <div className="flex flex-wrap gap-2">
                  {TONES.map(t => (
                    <button
                      key={t}
                      onClick={() => setSelectedTone(t)}
                      className={`button-utility ${selectedTone === t ? 'border-[var(--color-primary)] text-[var(--color-primary)] bg-[rgba(0,117,222,0.05)]' : ''}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-[var(--color-hairline)]">
              <button
                onClick={handleGenerate}
                disabled={loading || !topic}
                className="button-primary"
              >
                {loading ? <RefreshCw size={16} className="animate-spin mr-2" /> : <Sparkles size={16} className="mr-2" />}
                Generate 5 Captions
              </button>
            </div>
          </div>

          {loading && (
            <div className="flex flex-col items-center justify-center py-12 gap-3 text-[var(--color-ink-muted)]">
              <div className="w-6 h-6 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div>
              <p className="notion-body-md">Crafting creative captions...</p>
            </div>
          )}

          {captions.length > 0 && !loading && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-2">
                <span className="notion-eyebrow text-[var(--color-ink-muted)] uppercase flex items-center gap-2">
                  Generated Social Media Captions
                </span>
                <span className="notion-eyebrow bg-[rgba(0,0,0,0.05)] px-2 py-1 rounded-[var(--radius-sm)]">
                  5 Captions Ready
                </span>
              </div>

              <div className="space-y-3">
                {captions.map((cap, idx) => (
                  <div key={idx} className="feature-card flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#fff0f8] border-[#ff64c8]/20 hover:border-[#ff64c8]/50 transition-colors py-4">
                    <div className="flex gap-4 items-start flex-1">
                      <div className="w-6 h-6 shrink-0 rounded-[var(--radius-full)] bg-[rgba(255,100,200,0.2)] text-[var(--color-accent-pink)] flex items-center justify-center notion-caption font-bold">
                        {idx + 1}
                      </div>
                      <p className="font-telugu text-[var(--color-ink)] text-lg leading-relaxed">{cap}</p>
                    </div>
                    <button
                      onClick={() => handleCopy(cap, idx)}
                      className="button-utility shrink-0 bg-white"
                    >
                      {copiedIndex === idx ? <Check size={14} className="text-[var(--color-accent-green)] mr-1.5" /> : <Copy size={14} className="mr-1.5" />}
                      {copiedIndex === idx ? 'Copied' : 'Copy Caption'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default CaptionPage;
