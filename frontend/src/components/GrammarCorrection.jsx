import React, { useState } from 'react';
import { CheckSquare, Copy, Trash2, Loader2, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { grammarCorrect } from '../services/api';

const GrammarCorrection = ({ onComplete }) => {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCorrect = async () => {
    if (!inputText.trim()) {
      toast.error("Please enter text to correct");
      return;
    }
    
    setIsLoading(true);
    try {
      const data = await grammarCorrect(inputText);
      setResult(data);
      if (onComplete) onComplete();
      toast.success("Correction complete!");
    } catch (error) {
      toast.error("Failed to correct text.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-card rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-green-500/20 p-2 rounded-lg">
          <CheckSquare className="text-green-400" size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Grammar Correction</h2>
          <p className="text-sm text-gray-400">Fix grammar for English or Telugu text</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300">Original Text</label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter text with grammar mistakes..."
            className="w-full h-48 bg-slate-900/50 border border-white/10 rounded-2xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400 transition-all resize-none custom-scrollbar"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300">Corrected Text</label>
          <div className="relative h-48 bg-slate-900/50 border border-white/10 rounded-2xl p-4 flex flex-col group overflow-y-auto custom-scrollbar">
            {isLoading ? (
              <div className="h-full flex flex-col items-center justify-center text-green-400">
                <Loader2 className="animate-spin mb-2" size={32} />
                <span className="text-sm animate-pulse">Analyzing...</span>
              </div>
            ) : result ? (
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Correction</h4>
                  <p className="text-lg text-white font-medium">{result.corrected_text}</p>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 flex items-center gap-1"><Sparkles size={12}/> Explanation</h4>
                  <p className="text-sm text-gray-300">{result.explanation}</p>
                </div>
                <button
                  onClick={() => { navigator.clipboard.writeText(result.corrected_text); toast.success("Copied!"); }}
                  className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                >
                  <Copy size={16} />
                </button>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-600 italic">
                Results will appear here
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-white/10">
        <button
          onClick={() => { setInputText(''); setResult(null); }}
          disabled={!inputText && !result}
          className="px-6 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2"
        >
          <Trash2 size={18} />
          Clear
        </button>
        <button
          onClick={handleCorrect}
          disabled={isLoading || !inputText.trim()}
          className="px-8 py-2.5 bg-green-500 hover:bg-green-600 text-white font-medium rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-green-500/20"
        >
          {isLoading ? <Loader2 className="animate-spin" size={18} /> : <CheckSquare size={18} />}
          Correct Grammar
        </button>
      </div>
    </div>
  );
};

export default GrammarCorrection;
