import React, { useState } from 'react';
import { CheckSquare, Copy, Check, Sparkles, AlertCircle, ArrowRight, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';
import Sidebar from '../components/Sidebar';
import { grammarCorrect } from '../services/api';

const GRAMMAR_PRESETS = [
  { label: "Spec Example 1", text: "నేను స్కూల్ కి వెల్లాను" },
  { label: "Spelling Correction", text: "అతను హైదరాబాదు కి వెల్లాడు" },
  { label: "English Verb Agreement", text: "he go to college yesterday" },
  { label: "Telugu Honorific", text: "వారు రేపు వస్తాడు" }
];

const GrammarCorrectionPage = () => {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCorrect = async (textToCheck = inputText) => {
    if (!textToCheck.trim()) return;
    setLoading(true);
    try {
      const data = await grammarCorrect(textToCheck);
      setResult(data);
    } catch (e) {
      toast.error("Grammar check failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result?.corrected_text) return;
    navigator.clipboard.writeText(result.corrected_text);
    setCopied(true);
    toast.success("Corrected text copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-[calc(100vh-61px)] overflow-hidden bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header */}
          <div className="glass p-6 rounded-2xl border border-white/10 bg-slate-900/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
                <CheckSquare size={28} />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                  Telugu & English Grammar Checker
                </h1>
                <p className="text-xs md:text-sm text-gray-400">
                  Fix spelling errors, verb inflections, and grammatical mistakes with detailed explanations
                </p>
              </div>
            </div>
          </div>

          {/* Sample Preset Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
            <span className="text-xs text-gray-400 shrink-0 flex items-center gap-1 font-medium">
              <Sparkles size={13} className="text-emerald-400" /> Test Samples:
            </span>
            {GRAMMAR_PRESETS.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInputText(preset.text);
                  handleCorrect(preset.text);
                }}
                className="shrink-0 text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all"
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Input & Output Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Input Box */}
            <div className="glass p-5 rounded-2xl border border-white/10 bg-slate-900/40 flex flex-col justify-between h-72">
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Original Text
                </span>
                <span className="text-xs text-gray-500 font-mono">
                  {inputText.length} chars
                </span>
              </div>

              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type or paste Telugu or English text with potential mistakes..."
                className="w-full flex-1 my-3 bg-transparent resize-none border-none outline-none text-white text-base placeholder-gray-500 custom-scrollbar font-telugu"
              />

              <div className="flex justify-between items-center pt-2 border-t border-white/10">
                <button
                  onClick={() => { setInputText(''); setResult(null); }}
                  disabled={!inputText}
                  className="p-2 text-gray-400 hover:text-white disabled:opacity-30 transition-colors"
                >
                  <RotateCcw size={16} />
                </button>

                <button
                  onClick={() => handleCorrect()}
                  disabled={loading || !inputText.trim()}
                  className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-medium px-5 py-2 rounded-xl text-xs flex items-center gap-2 transition-all shadow-lg shadow-emerald-600/30"
                >
                  {loading ? 'Checking...' : 'Check Grammar'}
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Output Box */}
            <div className="glass p-5 rounded-2xl border border-emerald-500/30 bg-slate-900/60 flex flex-col justify-between h-72">
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckSquare size={14} /> Corrected Output
                </span>
                {result?.corrected_text && (
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded font-mono">
                    Corrected
                  </span>
                )}
              </div>

              <div className="w-full flex-1 my-3 overflow-y-auto text-lg text-white font-telugu leading-relaxed custom-scrollbar">
                {loading ? (
                  <div className="h-full flex items-center justify-center gap-2 text-gray-400">
                    <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-xs">Analyzing grammar...</span>
                  </div>
                ) : result?.corrected_text ? (
                  <div>
                    <p className="text-emerald-300 font-semibold mb-2">{result.corrected_text}</p>
                  </div>
                ) : (
                  <span className="text-gray-500 text-sm italic">
                    Grammatically corrected text will appear here...
                  </span>
                )}
              </div>

              <div className="flex justify-end pt-2 border-t border-white/10">
                <button
                  onClick={handleCopy}
                  disabled={!result?.corrected_text}
                  className="bg-white/10 hover:bg-white/20 disabled:opacity-30 text-white px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all"
                >
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy Corrected Text'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Grammar Explanation Box */}
          {result && (
            <div className="glass p-5 rounded-2xl border border-emerald-500/30 bg-slate-900/80 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <AlertCircle size={18} /> Detailed Grammar Correction Explanation
              </div>
              <p className="text-sm text-gray-300 whitespace-pre-line leading-relaxed font-sans">
                {result.explanation}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default GrammarCorrectionPage;
