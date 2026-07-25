import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Copy, Trash2, Loader2, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { translateText } from '../services/api';

const VoiceToText = ({ onComplete }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  
  // Setup SpeechRecognition
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'te-IN'; // Set to Telugu
      
      rec.onresult = (event) => {
        let currentTranscript = '';
        for (let i = 0; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
      };

      rec.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
        if (event.error !== 'no-speech') {
          toast.error(`Microphone error: ${event.error}`);
        }
      };

      rec.onend = () => {
        setIsListening(false);
      };
      
      setRecognition(rec);
    } else {
      toast.error("Speech Recognition API is not supported in this browser.");
    }
  }, []);

  const toggleListening = () => {
    if (!recognition) {
      toast.error("Speech Recognition API is not supported in this browser.");
      return;
    }
    
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setTranslatedText('');
      recognition.start();
      setIsListening(true);
      toast.success("Listening... Speak in Telugu");
    }
  };

  const handleTranslate = async () => {
    if (!transcript.trim()) {
      toast.error("No speech captured to translate.");
      return;
    }
    
    setIsTranslating(true);
    try {
      const result = await translateText(transcript);
      setTranslatedText(result);
      if (onComplete) onComplete();
      toast.success("Translation complete!");
    } catch (error) {
      toast.error("Failed to translate text.");
    } finally {
      setIsTranslating(false);
    }
  };

  const handleCopy = (text) => {
    if (text) {
      navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard!");
    }
  };

  return (
    <div className="glass-card rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-blue-500/20 p-2 rounded-lg">
          <Mic className="text-blue-400" size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Voice-to-Text</h2>
          <p className="text-sm text-gray-400">Speak in Telugu → Translate to English</p>
        </div>
      </div>

      <div className="flex flex-col items-center mb-8">
        <button
          onClick={toggleListening}
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
            isListening 
              ? 'bg-red-500/20 text-red-500 animate-pulse border-2 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)]' 
              : 'bg-blue-500 hover:bg-blue-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]'
          }`}
        >
          {isListening ? <MicOff size={32} /> : <Mic size={32} />}
        </button>
        <p className="mt-4 text-sm text-gray-400 font-medium">
          {isListening ? "Listening... Click to stop" : "Click microphone to start speaking (Telugu)"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2 relative">
          <label className="text-sm font-medium text-gray-300">Captured Telugu Text</label>
          <div className="h-40 bg-slate-900/50 border border-white/10 rounded-2xl p-4 overflow-y-auto custom-scrollbar text-lg font-telugu text-white">
            {transcript || <span className="text-gray-600 italic">Speech text will appear here...</span>}
          </div>
          {transcript && (
            <button onClick={() => handleCopy(transcript)} className="absolute top-9 right-2 p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all">
              <Copy size={16} />
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2 relative">
          <label className="text-sm font-medium text-gray-300">English Translation</label>
          <div className="h-40 bg-slate-900/50 border border-white/10 rounded-2xl p-4 overflow-y-auto custom-scrollbar text-lg text-white">
            {isTranslating ? (
              <div className="h-full flex flex-col items-center justify-center text-blue-400">
                <Loader2 className="animate-spin mb-2" size={24} />
                <span className="text-sm animate-pulse">Translating...</span>
              </div>
            ) : translatedText ? (
              translatedText
            ) : (
              <span className="text-gray-600 italic">Translation will appear here...</span>
            )}
          </div>
           {translatedText && (
            <button onClick={() => handleCopy(translatedText)} className="absolute top-9 right-2 p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all">
              <Copy size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-white/10">
        <button
          onClick={() => { setTranscript(''); setTranslatedText(''); }}
          disabled={!transcript}
          className="px-6 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Trash2 size={18} />
          Clear
        </button>
        <button
          onClick={handleTranslate}
          disabled={!transcript || isListening || isTranslating}
          className="px-8 py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg shadow-blue-500/20"
        >
          {isTranslating ? <Loader2 className="animate-spin" size={18} /> : <ArrowRight size={18} />}
          Translate to English
        </button>
      </div>
    </div>
  );
};

export default VoiceToText;
