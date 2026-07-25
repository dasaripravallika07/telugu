import React, { useState } from 'react';
import { Copy, Trash2, Loader2, Type } from 'lucide-react';
import toast from 'react-hot-toast';
import { transliterateText } from '../services/api';

const TransliterationForm = ({ onComplete }) => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleTransliterate = async () => {
    if (!inputText.trim()) {
      toast.error("Please enter text to transliterate");
      return;
    }
    
    setIsLoading(true);
    try {
      const result = await transliterateText(inputText);
      setOutputText(result);
      if (onComplete) onComplete();
      toast.success("Transliteration complete!");
    } catch (error) {
      toast.error("Failed to transliterate text. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (outputText) {
      navigator.clipboard.writeText(outputText);
      toast.success("Copied to clipboard!");
    }
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
  };

  return (
    <div className="glass-card rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-telugu-secondary/20 p-2 rounded-lg">
          <Type className="text-telugu-secondary" size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Transliterate</h2>
          <p className="text-sm text-gray-400">English Letters → Telugu Script</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300">English Text (Manglish/Telugish)</label>
          <div className="relative">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="e.g., 'Nenu Hyderabad lo untanu'"
              className="w-full h-48 bg-slate-900/50 border border-white/10 rounded-2xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-telugu-secondary transition-all resize-none custom-scrollbar"
            />
            <div className="absolute bottom-4 right-4 flex gap-2 text-xs text-gray-500">
              {inputText.length} chars | {inputText.split(/\s+/).filter(w => w.length > 0).length} words
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300">Telugu Script</label>
          <div className="relative h-48 bg-slate-900/50 border border-white/10 rounded-2xl p-4 flex flex-col group">
            {isLoading ? (
              <div className="flex-grow flex flex-col items-center justify-center text-telugu-secondary">
                <Loader2 className="animate-spin mb-2" size={32} />
                <span className="text-sm font-medium animate-pulse">Converting...</span>
              </div>
            ) : outputText ? (
              <>
                <p className="flex-grow text-white overflow-y-auto custom-scrollbar pr-2 text-2xl leading-relaxed font-telugu">
                  {outputText}
                </p>
                <button
                  onClick={handleCopy}
                  className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                  title="Copy to clipboard"
                >
                  <Copy size={18} />
                </button>
              </>
            ) : (
              <div className="flex-grow flex items-center justify-center text-gray-600 italic">
                Telugu text will appear here
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-white/10">
        <button
          onClick={handleClear}
          disabled={!inputText && !outputText}
          className="px-6 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Trash2 size={18} />
          Clear
        </button>
        <button
          onClick={handleTransliterate}
          disabled={isLoading || !inputText.trim()}
          className="px-8 py-2.5 bg-telugu-secondary hover:bg-telugu-secondary/90 text-white font-medium rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg shadow-telugu-secondary/20"
        >
          {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Type size={18} />}
          Transliterate
        </button>
      </div>
    </div>
  );
};

export default TransliterationForm;
