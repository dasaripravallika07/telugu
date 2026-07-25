import React, { useState, useEffect, useRef } from 'react';
import { Mic, Square, Volume2, Sparkles, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import Sidebar from '../components/Sidebar';

const VoiceAssistantPage = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'te-IN'; // Default to Telugu

      recognitionRef.current.onresult = (event) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        toast.error("Microphone access issue.");
        setIsRecording(false);
      };
    }
  }, []);

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      toast.error("Speech recognition not supported in this browser.");
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
      // Simulate AI response for demo purposes
      setTimeout(() => {
        if (transcript) setResponse(`మీరు చెప్పింది విన్నాను: "${transcript}". నేను ఎలా సహాయపడగలను?`);
      }, 1000);
    } else {
      setTranscript('');
      setResponse('');
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };

  const handleSpeak = () => {
    if (!response) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(response);
    utterance.lang = 'te-IN';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex h-[calc(100vh-61px)] overflow-hidden bg-[var(--color-canvas-soft)] text-[var(--color-ink)]">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
        <div className="max-w-3xl mx-auto space-y-8 pb-10">
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--color-accent-sky)] text-[#000000] rounded-[var(--radius-md)]">
              <Mic size={24} />
            </div>
            <div>
              <h1 className="notion-heading-2">Voice Assistant</h1>
              <p className="notion-body-md text-[var(--color-ink-muted)]">
                Voice-driven interaction to communicate without typing
              </p>
            </div>
          </div>

          <div className="feature-card flex flex-col items-center py-16 px-6 text-center space-y-8 bg-gradient-to-b from-white to-[var(--color-canvas-soft)]">
            
            <button
              onClick={toggleRecording}
              className={`w-32 h-32 rounded-[var(--radius-full)] flex items-center justify-center transition-all ${
                isRecording 
                ? 'bg-[var(--color-accent-pink)] text-white scale-105 notion-shadow-elevated animate-pulse' 
                : 'bg-[var(--color-canvas-soft)] text-[var(--color-ink)] border border-[var(--color-hairline)] hover:bg-[rgba(0,0,0,0.03)] notion-shadow-soft'
              }`}
            >
              {isRecording ? <Square size={40} fill="currentColor" /> : <Mic size={48} />}
            </button>

            <div className="space-y-2">
              <p className="notion-eyebrow text-[var(--color-ink-muted)] uppercase tracking-wider">
                {isRecording ? 'Listening...' : 'Tap to speak'}
              </p>
              {transcript && (
                <p className="text-2xl font-telugu text-[var(--color-ink)] min-h-[4rem] max-w-xl">
                  "{transcript}"
                </p>
              )}
            </div>

          </div>

          {response && (
            <div className="feature-card bg-[#e6f4ff] border-[#62aef0]/30 space-y-4">
              <div className="flex items-center justify-between border-b border-[#62aef0]/20 pb-3">
                <span className="notion-eyebrow text-[var(--color-primary)] uppercase flex items-center gap-2">
                  <Sparkles size={16} /> AI Assistant Response
                </span>
                <button 
                  onClick={handleSpeak}
                  className="button-utility bg-white border-transparent"
                >
                  <Volume2 size={16} className="mr-1.5" /> Listen
                </button>
              </div>
              
              <p className="text-xl font-telugu text-[var(--color-ink)] leading-relaxed pt-2">
                {response}
              </p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default VoiceAssistantPage;
