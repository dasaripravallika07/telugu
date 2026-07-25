import React, { useState } from 'react';
import { Image as ImageIcon, Copy, Loader2, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { generateCaption } from '../services/api';

const CaptionGenerator = ({ onComplete }) => {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('casual');
  const [captions, setCaptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast.error("Please enter a topic");
      return;
    }
    
    setIsLoading(true);
    try {
      const result = await generateCaption(topic, tone);
      setCaptions(result);
      if (onComplete) onComplete();
      toast.success("Captions generated!");
    } catch (error) {
      toast.error("Failed to generate captions.");
    } finally {
      setIsLoading(false);
    }
  };

  const tones = ["casual", "funny", "professional", "romantic", "inspirational"];

  return (
    <div className="glass-card rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-pink-500/20 p-2 rounded-lg">
          <ImageIcon className="text-pink-400" size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Caption Generator</h2>
          <p className="text-sm text-gray-400">Generate Telugu social media captions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-300">Topic / Description</label>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., A beautiful sunset at Tank Bund..."
              className="w-full h-24 bg-slate-900/50 border border-white/10 rounded-2xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all resize-none custom-scrollbar"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-300">Tone</label>
            <div className="flex flex-wrap gap-2">
              {tones.map((t) => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    tone === t 
                      ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/20' 
                      : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={handleGenerate}
            disabled={isLoading || !topic.trim()}
            className="w-full mt-2 px-8 py-3 bg-pink-500 hover:bg-pink-600 text-white font-medium rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-pink-500/20 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
            Generate Captions
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300">Generated Captions</label>
          <div className="h-64 bg-slate-900/50 border border-white/10 rounded-2xl p-4 overflow-y-auto custom-scrollbar flex flex-col gap-3">
            {isLoading ? (
              <div className="h-full flex flex-col items-center justify-center text-pink-400">
                <Loader2 className="animate-spin mb-2" size={32} />
                <span className="text-sm animate-pulse">Brewing magic...</span>
              </div>
            ) : captions.length > 0 ? (
              captions.map((cap, idx) => (
                <div key={idx} className="bg-white/5 p-3.5 rounded-xl border border-white/5 group relative pr-10">
                  <p className="text-sm text-gray-200">{cap}</p>
                  <button
                    onClick={() => { navigator.clipboard.writeText(cap); toast.success("Copied!"); }}
                    className="absolute top-1/2 -translate-y-1/2 right-3 p-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-gray-300 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Copy size={14} />
                  </button>
                </div>
              ))
            ) : (
              <div className="h-full flex items-center justify-center text-gray-600 italic">
                Captions will appear here
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaptionGenerator;
