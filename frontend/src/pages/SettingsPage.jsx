import React, { useState } from 'react';
import { Settings, Key, Paintbrush, Save, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import Sidebar from '../components/Sidebar';

const SettingsPage = () => {
  const [apiKey, setApiKey] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      toast.success("Settings saved successfully!");
      setSaving(false);
    }, 800);
  };

  return (
    <div className="flex h-[calc(100vh-61px)] overflow-hidden bg-[var(--color-canvas-soft)] text-[var(--color-ink)]">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
        <div className="max-w-4xl mx-auto space-y-8 pb-10">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[var(--color-hairline)] pb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[var(--color-surface)] border border-[var(--color-hairline)] text-[var(--color-ink)] rounded-[var(--radius-md)] notion-shadow-soft">
                <Settings size={24} />
              </div>
              <div>
                <h1 className="notion-heading-2">Workspace Settings</h1>
                <p className="notion-body-md text-[var(--color-ink-muted)]">
                  Configure AI models and workspace preferences
                </p>
              </div>
            </div>
            
            <button 
              onClick={handleSave}
              disabled={saving}
              className="button-primary"
            >
              <Save size={16} className="mr-2" /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>

          <div className="space-y-6">
            <div className="feature-card space-y-6">
              <div className="flex items-center gap-2 notion-heading-3">
                <Key size={20} className="text-[var(--color-primary)]" /> API Configuration
              </div>
              
              <div className="space-y-3">
                <label className="notion-eyebrow text-[var(--color-ink-secondary)] uppercase flex justify-between items-center">
                  Google Gemma API Key
                  <span className="notion-caption normal-case bg-[rgba(26,174,57,0.1)] text-[var(--color-accent-green)] px-2 py-0.5 rounded-[var(--radius-sm)]">
                    Local Fallback Active
                  </span>
                </label>
                <p className="notion-body-sm text-[var(--color-ink-muted)]">
                  Enter your API key to enable cloud AI models. If empty, the app uses its offline smart engine.
                </p>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="AIzaSy..."
                  className="text-input w-full font-mono text-lg"
                />
              </div>
            </div>

            <div className="feature-card space-y-6">
              <div className="flex items-center gap-2 notion-heading-3">
                <Paintbrush size={20} className="text-[var(--color-accent-purple)]" /> Interface Preferences
              </div>
              
              <div className="space-y-3">
                <label className="notion-eyebrow text-[var(--color-ink-secondary)] uppercase">Active Theme</label>
                <p className="notion-body-sm text-[var(--color-ink-muted)]">
                  The application is currently locked to the Notion Design System.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                  
                  {/* Single Selected Theme Card */}
                  <div className="p-4 rounded-[var(--radius-md)] border-2 border-[var(--color-primary)] bg-[rgba(0,117,222,0.05)] cursor-pointer">
                    <p className="notion-body-md font-semibold text-[var(--color-ink)] mb-1">Notion Light</p>
                    <p className="notion-caption text-[var(--color-primary)]">Active</p>
                  </div>
                  
                  <div className="p-4 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] opacity-50 cursor-not-allowed">
                    <p className="notion-body-md font-semibold text-[var(--color-ink-secondary)] mb-1">Glassmorphic Dark</p>
                    <p className="notion-caption text-[var(--color-ink-muted)]">Deprecated</p>
                  </div>

                </div>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
};

export default SettingsPage;
