import React, { useState, useEffect } from 'react';
import { 
  Languages, ArrowRightLeft, Volume2, Copy, Check, 
  Sparkles, RotateCcw, History, ArrowRight
} from 'lucide-react';
import toast from 'react-hot-toast';
import Sidebar from '../components/Sidebar';
import { translateText, getHistory } from '../services/api';

const SAMPLE_PRESETS = [
  { label: "Greetings", text: "How are you doing today?" },
  { label: "Introduction", text: "My name is Rahul and I live in Hyderabad." },
  { label: "Study", text: "I am preparing for my final semester exams." },
  { label: "Telugu to EN", text: "మీరు ఎలా ఉన్నారు? నేను బాగున్నాను." }
];

const TranslationPage = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [sourceLang, setSourceLang] = useState('English');
  const [targetLang, setTargetLang] = useState('Telugu');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const data = await getHistory();
    setHistory(data.filter(i => i.feature_type === 'translation'));
  };

  const handleTranslate = async (textToTranslate = inputText) => {
    if (!textToTranslate.trim()) return;
    setLoading(true);
    try {
      const result = await translateText(textToTranslate);
      setOutputText(result);
      loadHistory();
    } catch (err) {
      toast.error("Translation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(outputText);
    setOutputText(inputText);
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    toast.success("Translation copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = (text, lang) => {
    if (!text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'Telugu' ? 'te-IN' : 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
    toast.success(`Playing audio in ${lang}...`);
  };

  return (
    <div className="flex h-[calc(100vh-61px)] overflow-hidden bg-[var(--color-canvas-soft)] text-[var(--color-ink)]">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
        <div className="max-w-5xl mx-auto space-y-8 pb-10">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[var(--color-primary)] text-white rounded-[var(--radius-md)]">
                <Languages size={24} />
              </div>
              <div>
                <h1 className="notion-heading-2">Telugu ↔ English Translation</h1>
                <p className="notion-body-md text-[var(--color-ink-muted)]">
                  Instant, high-accuracy translation with audio pronunciation
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-[var(--color-surface)] p-1.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] notion-shadow-soft">
              <span className="px-3 py-1.5 rounded-[var(--radius-sm)] bg-[rgba(0,0,0,0.05)] text-[var(--color-ink)] font-medium notion-body-sm">
                {sourceLang}
              </span>
              <button 
                onClick={swapLanguages}
                className="p-2 hover:bg-[rgba(0,0,0,0.05)] rounded-[var(--radius-sm)] text-[var(--color-ink-muted)] transition-colors"
                title="Swap Languages"
              >
                <ArrowRightLeft size={16} />
              </button>
              <span className="px-3 py-1.5 rounded-[var(--radius-sm)] bg-[rgba(0,0,0,0.05)] text-[var(--color-ink)] font-medium notion-body-sm">
                {targetLang}
              </span>
            </div>
          </div>

          {/* Sample Presets */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
            <span className="notion-eyebrow text-[var(--color-ink-muted)] shrink-0 flex items-center gap-1 uppercase">
              <Sparkles size={14} className="text-[var(--color-accent-orange)]" /> Presets:
            </span>
            {SAMPLE_PRESETS.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInputText(preset.text);
                  handleTranslate(preset.text);
                }}
                className="button-utility"
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Translation Main Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Input Box */}
            <div className="feature-card flex flex-col justify-between h-80">
              <div className="flex justify-between items-center pb-3 border-b border-[var(--color-hairline)]">
                <span className="notion-eyebrow text-[var(--color-ink-muted)] uppercase">
                  Input ({sourceLang})
                </span>
                <span className="notion-caption text-[var(--color-ink-faint)]">
                  {inputText.length} chars
                </span>
              </div>

              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Type or paste ${sourceLang} text here...`}
                className="w-full flex-1 my-4 bg-transparent resize-none border-none outline-none text-[var(--color-ink)] notion-body-md placeholder-[var(--color-ink-faint)] custom-scrollbar"
              />

              <div className="flex justify-between items-center pt-3 border-t border-[var(--color-hairline)]">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleSpeak(inputText, sourceLang)}
                    disabled={!inputText}
                    className="p-2 text-[var(--color-ink-muted)] hover:bg-[rgba(0,0,0,0.05)] rounded-[var(--radius-sm)] disabled:opacity-30 transition-colors"
                  >
                    <Volume2 size={18} />
                  </button>
                  <button
                    onClick={() => { setInputText(''); setOutputText(''); }}
                    disabled={!inputText}
                    className="p-2 text-[var(--color-ink-muted)] hover:bg-[rgba(0,0,0,0.05)] rounded-[var(--radius-sm)] disabled:opacity-30 transition-colors"
                  >
                    <RotateCcw size={16} />
                  </button>
                </div>

                <button
                  onClick={() => handleTranslate()}
                  disabled={loading || !inputText.trim()}
                  className="button-primary px-5 py-2 text-sm"
                >
                  {loading ? 'Translating...' : 'Translate'}
                </button>
              </div>
            </div>

            {/* Output Box */}
            <div className="feature-card flex flex-col justify-between h-80 bg-[#f9fbff] border-[#0075de]/20">
              <div className="flex justify-between items-center pb-3 border-b border-[var(--color-hairline)]">
                <span className="notion-eyebrow text-[var(--color-primary)] uppercase flex items-center gap-1.5">
                  <Sparkles size={14} /> Output ({targetLang})
                </span>
              </div>

              <div className="w-full flex-1 my-4 overflow-y-auto text-lg text-[var(--color-ink)] font-telugu leading-relaxed custom-scrollbar">
                {loading ? (
                  <div className="h-full flex items-center justify-center gap-2 text-[var(--color-ink-muted)]">
                    <div className="w-4 h-4 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div>
                    <span className="notion-body-sm">AI is translating...</span>
                  </div>
                ) : outputText ? (
                  outputText
                ) : (
                  <span className="text-[var(--color-ink-faint)] notion-body-sm italic">
                    Translated output will appear here...
                  </span>
                )}
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-[var(--color-hairline)]">
                <button
                  onClick={() => handleSpeak(outputText, targetLang)}
                  disabled={!outputText}
                  className="button-utility text-[var(--color-ink-muted)] border-transparent"
                >
                  <Volume2 size={16} className="mr-1.5" />
                  Listen
                </button>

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

          {/* Quick History List */}
          {history.length > 0 && (
            <div className="feature-card space-y-4">
              <div className="flex items-center gap-2 notion-eyebrow text-[var(--color-ink-muted)] border-b border-[var(--color-hairline)] pb-2 uppercase">
                <History size={16} /> Recent Translations
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {history.slice(0, 4).map((item, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => { setInputText(item.input_text); setOutputText(item.output_text); }}
                    className="p-4 bg-[var(--color-canvas-soft)] rounded-[var(--radius-md)] border border-[var(--color-hairline)] cursor-pointer hover:border-[var(--color-primary)] transition-colors"
                  >
                    <p className="notion-body-sm text-[var(--color-ink-secondary)] line-clamp-1 mb-1">{item.input_text}</p>
                    <p className="notion-body-sm font-semibold text-[var(--color-ink)] line-clamp-1">{item.output_text}</p>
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

export default TranslationPage;
