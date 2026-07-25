import React, { useState, useEffect } from 'react';
import { BookOpen, Loader2, Volume2 } from 'lucide-react';
import { getDailyWord } from '../services/api';

const DailyWord = () => {
  const [wordData, setWordData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchWord = async () => {
      try {
        const data = await getDailyWord();
        setWordData(data);
      } catch (error) {
        console.error("Failed to load word");
      } finally {
        setIsLoading(false);
      }
    };
    fetchWord();
  }, []);

  return (
    <div className="glass-card rounded-3xl p-6 md:p-10 shadow-2xl border border-white/10 flex flex-col items-center justify-center min-h-[400px] text-center relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="flex items-center gap-2 mb-8 text-yellow-400 z-10">
        <BookOpen size={20} />
        <span className="font-semibold tracking-widest uppercase text-sm">Word of the Day</span>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center text-yellow-500 z-10">
          <Loader2 className="animate-spin mb-4" size={40} />
          <span>Fetching today's word...</span>
        </div>
      ) : wordData ? (
        <div className="z-10 flex flex-col items-center max-w-lg">
          <h1 className="text-6xl md:text-7xl font-bold font-telugu text-white mb-2 tracking-wide text-shadow-sm">
            {wordData.telugu_word.split(' ')[0]}
          </h1>
          {wordData.telugu_word.includes('(') && (
            <p className="text-xl text-yellow-400 mb-6">
              {wordData.telugu_word.match(/\((.*?)\)/)[0]}
            </p>
          )}
          
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6" />
          
          <h3 className="text-2xl font-medium text-gray-200 mb-6">
            "{wordData.english_meaning}"
          </h3>
          
          <div className="bg-black/20 p-5 rounded-2xl border border-white/5 w-full">
            <p className="text-sm text-gray-400 uppercase tracking-wider mb-2 font-semibold">Example</p>
            <p className="text-lg text-gray-300 italic">{wordData.example}</p>
          </div>
        </div>
      ) : (
        <div className="text-gray-500 z-10">Unable to load word of the day.</div>
      )}
    </div>
  );
};

export default DailyWord;
