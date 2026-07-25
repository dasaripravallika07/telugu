import React, { useState, useEffect, useRef } from 'react';
import { Type, RotateCcw, Copy, Check, History } from 'lucide-react';
import toast from 'react-hot-toast';
import Sidebar from '../components/Sidebar';
import { transliterateText, getHistory } from '../services/api';

const TransliterationPage = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([]);
  const debounceTimer = useRef(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const data = await getHistory();
    setHistory(data.filter(i => i.feature_type === 'transliteration'));
  };

  const handleTransliterate = async (text) => {
    if (!text.trim()) {
      setOutputText('');
      return;
    }
    setLoading(true);
    try {
      const result = await transliterateText(text);
      setOutputText(result);
    } catch (err) {
      // Offline fallback handles errors usually
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const text = e.target.value;
    setInputText(text);

    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      handleTransliterate(text);
    }, 400); // 400ms debounce
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    toast.success("Transliteration copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-[calc(100vh-61px)] overflow-hidden bg-[var(--color-canvas-soft)] text-[var(--color-ink)]">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
        <div className="max-w-5xl mx-auto space-y-8 pb-10">
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--color-accent-orange)] text-white rounded-[var(--radius-md)]">
              <Type size={24} />
            </div>
            <div>
              <h1 className="notion-heading-2">Telugu Transliteration</h1>
              <p className="notion-body-md text-[var(--color-ink-muted)]">
                Type in phonetic English (Tanglish) to instantly convert to Telugu script
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="feature-card flex flex-col justify-between h-96">
              <div className="flex justify-between items-center pb-3 border-b border-[var(--color-hairline)]">
                <span className="notion-eyebrow text-[var(--color-ink-muted)] uppercase">Phonetic English</span>
              </div>
              <textarea
                value={inputText}
                onChange={handleInputChange}
                placeholder="Start typing in English... (e.g. Nenu Hyderabad lo untanu)"
                className="w-full flex-1 my-4 bg-transparent resize-none border-none outline-none text-[var(--color-ink)] notion-body-md placeholder-[var(--color-ink-faint)] custom-scrollbar"
              />
              <div className="flex justify-between items-center pt-3 border-t border-[var(--color-hairline)]">
                <button
                  onClick={() => { setInputText(''); setOutputText(''); }}
                  disabled={!inputText}
                  className="button-utility text-[var(--color-ink-muted)] border-transparent"
                >
                  <RotateCcw size={16} className="mr-1.5" /> Clear
                </button>
              </div>
            </div>

            <div className="feature-card flex flex-col justify-between h-96 bg-[#fff7eb] border-[#dd5b00]/20">
              <div className="flex justify-between items-center pb-3 border-b border-[var(--color-hairline)]">
                <span className="notion-eyebrow text-[var(--color-accent-orange-deep)] uppercase flex items-center gap-1.5">
                  Telugu Script
                </span>
                {loading && <div className="w-3 h-3 border-2 border-[var(--color-accent-orange)] border-t-transparent rounded-full animate-spin"></div>}
              </div>
              <div className="w-full flex-1 my-4 overflow-y-auto text-xl text-[var(--color-ink)] font-telugu leading-relaxed custom-scrollbar">
                {outputText || <span className="text-[var(--color-ink-faint)] text-sm italic">నేను హైదరాబాద్ లో ఉంటాను...</span>}
              </div>
              <div className="flex justify-end items-center pt-3 border-t border-[var(--color-hairline)]">
                <button
                  onClick={handleCopy}
                  disabled={!outputText}
                  className="button-utility"
                >
                  {copied ? <Check size={14} className="text-[var(--color-accent-green)] mr-1.5" /> : <Copy size={14} className="mr-1.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default TransliterationPage;
