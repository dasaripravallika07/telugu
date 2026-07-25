import React, { useState, useEffect } from 'react';
import { CheckSquare, ArrowRight, ArrowRightLeft, BookOpen } from 'lucide-react';
import toast from 'react-hot-toast';
import Sidebar from '../components/Sidebar';
import { grammarCorrect, getHistory } from '../services/api';

const GrammarPage = () => {
  const [inputText, setInputText] = useState('');
  const [outputData, setOutputData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFix = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    try {
      const result = await grammarCorrect(inputText);
      setOutputData(result);
    } catch (e) {
      toast.error("Failed to check grammar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-61px)] overflow-hidden bg-[var(--color-canvas-soft)] text-[var(--color-ink)]">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
        <div className="max-w-4xl mx-auto space-y-8 pb-10">
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--color-accent-teal)] text-white rounded-[var(--radius-md)]">
              <CheckSquare size={24} />
            </div>
            <div>
              <h1 className="notion-heading-2">Grammar & Spell Check</h1>
              <p className="notion-body-md text-[var(--color-ink-muted)]">
                Fix Telugu spelling, grammar, and verb inflections instantly
              </p>
            </div>
          </div>

          <div className="feature-card space-y-6">
            <div>
              <p className="notion-eyebrow text-[var(--color-ink-muted)] uppercase mb-3">Input Text (Telugu or English)</p>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste text here to check for errors..."
                className="text-input w-full h-40 resize-none font-telugu"
              />
            </div>

            <div className="flex justify-end pt-4 border-t border-[var(--color-hairline)]">
              <button
                onClick={handleFix}
                disabled={loading || !inputText.trim()}
                className="button-primary"
              >
                {loading ? 'Checking...' : 'Check Grammar'}
                {!loading && <ArrowRight size={16} className="ml-2" />}
              </button>
            </div>
          </div>

          {outputData && (
            <div className="feature-card bg-[#eafffa] border-[#2a9d99]/20 space-y-4">
              <p className="notion-eyebrow text-[var(--color-accent-teal)] uppercase flex items-center gap-2 border-b border-[#2a9d99]/20 pb-2">
                <CheckSquare size={16} /> Corrected Text
              </p>
              <p className="text-xl font-telugu text-[var(--color-ink)] leading-relaxed">
                {outputData.corrected_text}
              </p>
              
              <div className="mt-4 p-4 bg-white rounded-[var(--radius-md)] border border-[#2a9d99]/10">
                <p className="notion-eyebrow text-[var(--color-ink-muted)] uppercase flex items-center gap-2 mb-2">
                  <BookOpen size={14} /> Grammar Rule Explanation
                </p>
                <p className="notion-body-sm font-telugu text-[var(--color-ink-secondary)]">
                  {outputData.explanation}
                </p>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default GrammarPage;
