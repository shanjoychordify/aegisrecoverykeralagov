const fs = require('fs');

const code = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');

const newCode = `import React from 'react';
import { 
  Shield, Phone, Sparkles, Wind, BookOpen, 
  HeartHandshake, Lock, Terminal, Smartphone, FileText,
  KeyRound
} from 'lucide-react';
import { UserSession, NavTab } from '../types';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  isCaregiverView: boolean;
  setIsCaregiverView: (val: boolean) => void;
  session: UserSession;
  onOpenAuth: () => void;
}

const TABS = [
  { id: 'panic', label: 'Crisis Panic Tap', Icon: Phone, color: 'red' },
  { id: 'ai', label: 'Guarded AI Support', Icon: Sparkles, color: 'indigo' },
  { id: 'coping', label: 'Coping Toolkit & Plan', Icon: Wind, color: 'teal' },
  { id: 'education', label: 'Educational Hub', Icon: BookOpen, color: 'indigo' },
  { id: 'caregiver', label: 'Caregiver Mode', Icon: HeartHandshake, color: 'purple' },
  { id: 'security', label: 'Privacy & Consent', Icon: Lock, color: 'slate' },
  { id: 'tests', label: 'Security Test Suite', Icon: Terminal, color: 'emerald' },
  { id: 'mobile_demo', label: 'Mobile App Demo', Icon: Smartphone, color: 'emerald' },
  { id: 'threat_model', label: 'Threat Model Docs', Icon: FileText, color: 'slate' }
] as const;

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, setActiveTab, 
  isCaregiverView, setIsCaregiverView, 
  session, onOpenAuth 
}) => {
  return (
    <header id="aegis-app-header" className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div id="header-inner-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div id="header-top-row" className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Status */}
          <div id="header-logo-group" className="flex items-center gap-3">
            <div id="header-logo-icon" className="p-2 bg-gradient-to-br from-red-600 to-indigo-600 rounded-xl text-white shadow-lg shadow-red-600/20">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div id="header-brand-row" className="flex items-center gap-2">
                <span id="header-brand-name" className="font-extrabold text-base tracking-tight text-white">AegisRecovery</span>
                <span id="header-hipaa-tag" className="hidden sm:inline-block px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold rounded">
                  HIPAA GUARDED
                </span>
              </div>
              <p id="header-tagline" className="text-[10px] text-slate-400 hidden sm:block">Substance Use Disorder Support &amp; Caregiver Platform</p>
            </div>
          </div>

          {/* Quick Actions & Caregiver Toggle */}
          <div id="header-actions-group" className="flex items-center gap-2 sm:gap-3">
            {/* Auth Session Button */}
            <button
              id="auth-session-header-btn"
              onClick={onOpenAuth}
              className={\`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 \${
                session.isAuthenticated
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                  : 'bg-indigo-600 text-white border-indigo-500 hover:bg-indigo-500 shadow-md'
              }\`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{session.isAuthenticated ? \`\${session.role.toUpperCase()} (LOCKED)\` : 'AUTH LOCK'}</span>
              <span className="md:hidden">{session.isAuthenticated ? 'AUTH' : 'LOCK'}</span>
            </button>

            {/* View Mode Switcher */}
            <button
              id="mode-switcher-toggle"
              onClick={() => {
                const nextVal = !isCaregiverView;
                setIsCaregiverView(nextVal);
                if (nextVal) setActiveTab('caregiver');
                else setActiveTab('panic');
              }}
              className={\`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all \${
                isCaregiverView
                  ? 'bg-purple-600 text-white border-purple-400 shadow-md'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }\`}
            >
              {isCaregiverView ? 'Caregiver View Active' : 'Patient Recovery View'}
            </button>

            {/* Persistent Panic Tap Jump Button */}
            <button
              id="persistent-panic-trigger-btn"
              onClick={() => {
                setIsCaregiverView(false);
                setActiveTab('panic');
              }}
              className="px-3.5 py-1.5 bg-red-600 hover:bg-red-500 text-white text-xs font-black rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-1.5 transition-all animate-pulse"
            >
              <Phone className="w-3.5 h-3.5" /> 🚨 PANIC TAP
            </button>
          </div>
        </div>

        {/* Tab Navigation Navigation Bar */}
        <nav id="header-nav-tabs-bar" className="flex overflow-x-auto py-2 gap-1 scrollbar-none border-t border-slate-800/60 text-xs font-semibold">
          {TABS.map(({ id, label, Icon, color }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                id={\`nav-tab-\${id}\`}
                onClick={() => setActiveTab(id as NavTab)}
                className={\`px-3 py-2 rounded-xl whitespace-nowrap flex items-center gap-1.5 transition-all \${
                  isActive
                    ? \`bg-\${color}-600 text-white font-extrabold shadow-md\`
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }\`}
              >
                <Icon className={\`w-3.5 h-3.5 \${isActive ? 'text-white' : \`text-\${color}-400\`}\`} /> {label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
`
fs.writeFileSync('src/components/Navbar.tsx', newCode);
console.log('Done refactoring Navbar.tsx');
