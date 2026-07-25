import React, { useState, useEffect } from 'react';
import { Quote, BookOpen, Heart } from 'lucide-react';
import Sidebar from '../components/Sidebar';

const QUOTES = [
  { text: "కృషితో నాస్తి దుర్భిక్షం", english: "With hard work, there is no poverty.", author: "Telugu Proverb" },
  { text: "ధర్మో రక్షతి రక్షితః", english: "Dharma protects those who protect it.", author: "Mahabharata" },
  { text: "ఆరోగ్యమే మహాభాగ్యం", english: "Health is wealth.", author: "Telugu Proverb" }
];

const QuotesPage = () => {
  return (
    <div className="flex h-[calc(100vh-61px)] overflow-hidden bg-[var(--color-canvas-soft)] text-[var(--color-ink)]">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
        <div className="max-w-4xl mx-auto space-y-8 pb-10">
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--color-accent-purple)] text-[var(--color-accent-purple-deep)] rounded-[var(--radius-md)]">
              <Quote size={24} />
            </div>
            <div>
              <h1 className="notion-heading-2">Telugu Quotes & Wisdom</h1>
              <p className="notion-body-md text-[var(--color-ink-muted)]">
                Explore daily Telugu literary proverbs & inspirational quotes
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {QUOTES.map((q, idx) => (
              <div key={idx} className="feature-card flex flex-col justify-between hover:notion-shadow-soft transition-shadow bg-[#fcf8ff] border-[#d6b6f6]/50">
                <Quote size={32} className="text-[var(--color-accent-purple)] opacity-30 mb-4" />
                <p className="notion-heading-3 font-telugu text-[var(--color-ink)] mb-4 leading-relaxed">
                  "{q.text}"
                </p>
                <div>
                  <p className="notion-body-sm text-[var(--color-ink-secondary)] italic mb-2">
                    {q.english}
                  </p>
                  <p className="notion-eyebrow text-[var(--color-accent-purple-deep)] uppercase flex items-center gap-1.5">
                    <BookOpen size={14} /> {q.author}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
};

export default QuotesPage;
