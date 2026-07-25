import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Languages, Type, Mic, 
  CheckSquare, Sparkles, Quote, History, Settings
} from 'lucide-react';

const Sidebar = () => {
  const mainFeatures = [
    { path: '/dashboard', label: 'Dashboard Hub', icon: LayoutDashboard },
    { path: '/translation', label: 'Telugu ↔ English', icon: Languages },
    { path: '/transliteration', label: 'Transliteration', icon: Type },
    { path: '/voice', label: 'Voice Assistant', icon: Mic },
    { path: '/grammar', label: 'Grammar Correction', icon: CheckSquare },
    { path: '/caption', label: 'AI Captions', icon: Sparkles },
    { path: '/quotes', label: 'Quotes & Wisdom', icon: Quote },
  ];

  const workspaceFeatures = [
    { path: '/history', label: 'Activity History', icon: History },
    { path: '/settings', label: 'Settings & API', icon: Settings },
  ];

  return (
    <aside className="w-64 flex-shrink-0 border-r border-[var(--color-hairline)] bg-[var(--color-surface)] hidden md:flex flex-col h-full">
      <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar">
        
        <div className="mb-6">
          <p className="notion-eyebrow text-[var(--color-ink-muted)] mb-2 px-3 uppercase tracking-wider">
            AI Features
          </p>
          <div className="flex flex-col gap-1">
            {mainFeatures.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => 
                  `flex items-center gap-3 px-3 py-2 rounded-[var(--radius-sm)] transition-colors notion-body-sm ${
                    isActive 
                    ? 'bg-[var(--color-canvas-soft)] text-[var(--color-ink)] font-semibold' 
                    : 'text-[var(--color-ink-secondary)] hover:bg-[rgba(0,0,0,0.03)] hover:text-[var(--color-ink)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon size={18} className={isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-ink-faint)]'} />
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>

        <div>
          <p className="notion-eyebrow text-[var(--color-ink-muted)] mb-2 px-3 uppercase tracking-wider">
            Workspace
          </p>
          <div className="flex flex-col gap-1">
            {workspaceFeatures.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => 
                  `flex items-center gap-3 px-3 py-2 rounded-[var(--radius-sm)] transition-colors notion-body-sm ${
                    isActive 
                    ? 'bg-[var(--color-canvas-soft)] text-[var(--color-ink)] font-semibold' 
                    : 'text-[var(--color-ink-secondary)] hover:bg-[rgba(0,0,0,0.03)] hover:text-[var(--color-ink)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon size={18} className={isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-ink-faint)]'} />
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>

      </div>
    </aside>
  );
};

export default Sidebar;
