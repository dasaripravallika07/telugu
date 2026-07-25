import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Languages, Type, Mic, CheckSquare, Sparkles, 
  Zap, ShieldCheck, GraduationCap, Store, Heart, Users,
  ArrowRight
} from 'lucide-react';

const StickerTile = ({ icon: Icon, colorHex, bgColorHex, title, desc, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.4 }}
    className="feature-card flex flex-col h-full"
  >
    <div 
      className="w-10 h-10 rounded-[var(--radius-lg)] flex items-center justify-center mb-4"
      style={{ backgroundColor: bgColorHex, color: colorHex }}
    >
      <Icon size={20} />
    </div>
    <h3 className="notion-heading-3 mb-2">{title}</h3>
    <p className="notion-body-md text-[var(--color-ink-muted)] leading-relaxed flex-1">
      {desc}
    </p>
  </motion.div>
);

const Landing = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-canvas-soft)]">
      
      {/* Hero "Night" Band */}
      <section className="w-full bg-[var(--color-secondary)] text-white relative overflow-hidden flex flex-col items-center pt-24 pb-32 px-6">
        
        {/* Playful Sticker Constellations (Decorative Only) */}
        <div className="absolute top-10 left-10 w-12 h-12 bg-[var(--color-accent-pink)] rounded-lg rotate-12 opacity-80" />
        <div className="absolute bottom-20 right-10 w-16 h-16 bg-[var(--color-accent-teal)] rounded-full opacity-90 blur-[1px]" />
        <div className="absolute top-32 right-32 w-8 h-8 bg-[var(--color-accent-orange)] rounded-sm -rotate-6 opacity-80" />
        <div className="absolute bottom-10 left-32 w-10 h-10 bg-[var(--color-accent-purple)] rounded-full opacity-70" />

        <div className="max-w-4xl text-center z-10">
          <span className="notion-eyebrow bg-white/10 px-3 py-1 rounded-[var(--radius-full)] text-[var(--color-accent-sky)] mb-6 inline-block">
            TeluguBridge AI v1.0
          </span>
          <h1 className="notion-display-1 mb-6 text-white tracking-tighter">
            Break Language Barriers. <br />
            Meet the New Standard.
          </h1>
          <p className="notion-title text-white/80 max-w-2xl mx-auto mb-10 font-normal">
            A unified AI platform providing seamless Telugu-English translation, transliteration, voice assistance, and grammar correction in one workspace.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/dashboard" className="button-primary text-lg px-8 py-4">
              Get TeluguBridge free
            </Link>
            <Link to="/translation" className="button-secondary text-lg px-8 py-4">
              Try Translation
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Area - Canvas Soft */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-24 space-y-32">
        
        {/* Personas Section */}
        <section>
          <div className="max-w-2xl mb-12">
            <h2 className="notion-heading-1 mb-4">Designed for everyday life.</h2>
            <p className="notion-body-md text-[var(--color-ink-muted)]">
              Whether you're studying, creating content, or running a business, TeluguBridge adapts to how you write and speak.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StickerTile 
              icon={GraduationCap} colorHex="#391c57" bgColorHex="#d6b6f6" // Purple
              title="Students" desc="Understand English study materials, translate notes, and draft Telugu essays effortlessly."
              delay={0}
            />
            <StickerTile 
              icon={Sparkles} colorHex="#793400" bgColorHex="#ff64c8" // Pink (Using orange deep text for contrast)
              title="Creators" desc="Generate viral Telugu captions with emojis & trending hashtags across 10 categories."
              delay={0.1}
            />
            <StickerTile 
              icon={Store} colorHex="#523410" bgColorHex="#1aae39" // Green
              title="Businesses" desc="Translate customer inquiries, create promotional content, and broaden market reach."
              delay={0.2}
            />
            <StickerTile 
              icon={Mic} colorHex="#000000" bgColorHex="#62aef0" // Sky
              title="Elderly" desc="Voice-driven interaction to easily communicate in native Telugu without typing."
              delay={0.3}
            />
          </div>
        </section>

        {/* Features Section */}
        <section>
          <div className="max-w-2xl mb-12">
            <h2 className="notion-heading-1 mb-4">Everything you need.</h2>
            <p className="notion-body-md text-[var(--color-ink-muted)]">
              Six powerful AI tools consolidated into one clean workspace.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StickerTile 
              icon={Languages} colorHex="#ffffff" bgColorHex="#0075de" // Primary Blue (Structural Exception for impact)
              title="Translation" desc="High-accuracy auto-language detection with instant translation and audio pronunciation."
              delay={0}
            />
            <StickerTile 
              icon={Type} colorHex="#ffffff" bgColorHex="#dd5b00" // Orange
              title="Transliteration" desc="Type phonetic English ('Nenu Hyderabad') and instantly get native Telugu script."
              delay={0.1}
            />
            <StickerTile 
              icon={CheckSquare} colorHex="#ffffff" bgColorHex="#2a9d99" // Teal
              title="Grammar Fix" desc="Instantly fix spelling errors and grammatical mistakes with detailed rule explanations."
              delay={0.2}
            />
            <StickerTile 
              icon={Sparkles} colorHex="#ffffff" bgColorHex="#ff64c8" // Pink
              title="AI Captions" desc="Generate highly-engaging Telugu captions complete with emojis and hashtags."
              delay={0.3}
            />
            <StickerTile 
              icon={ShieldCheck} colorHex="#391c57" bgColorHex="#d6b6f6" // Purple
              title="History Hub" desc="Search, filter, and export all your past activity logs as beautiful PDF reports."
              delay={0.4}
            />
            <StickerTile 
              icon={Zap} colorHex="#ffffff" bgColorHex="#000000" // Black/Ink
              title="Fast Offline Engine" desc="Never lose context. Our smart local fallback engine keeps you working even without an API."
              delay={0.5}
            />
          </div>
        </section>

        {/* Footer CTA */}
        <section className="text-center py-16">
          <h2 className="notion-display-2 mb-8">Ready to bridge the gap?</h2>
          <Link to="/dashboard" className="button-primary text-lg px-10 py-5">
            Launch TeluguBridge
          </Link>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-[var(--color-ink)]">
            <div className="bg-[var(--color-primary)] text-white p-1 rounded">
              <Languages size={14} />
            </div>
            <span className="notion-title text-[16px]">TeluguBridge</span>
          </div>
          <p className="notion-caption text-[var(--color-ink-muted)]">
            © 2026 TeluguBridge. Built with React & FastAPI.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
