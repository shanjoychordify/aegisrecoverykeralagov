import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { NavTab } from './types';
import { PanicTapCrisis } from './components/crisis/PanicTapCrisis';
import { AIGuardedSupport } from './components/ai/AIGuardedSupport';
import { CopingToolkit } from './components/coping/CopingToolkit';
import { EducationalHub } from './components/education/EducationalHub';
import { CaregiverMode } from './components/caregiver/CaregiverMode';
import { SecurityPrivacyCenter } from './components/security/SecurityPrivacyCenter';
import { SecurityTestSuite } from './components/security/SecurityTestSuite';
import { ThreatModelDocs } from './components/docs/ThreatModelDocs';
import { MobileDemoView } from './components/mobile/MobileDemoView';
import { AuthModal } from './components/auth/AuthModal';
import { DataRetentionManager } from './security/dataRetentionManager';
import { UserSession } from './types';

const TabContent: React.FC<{ activeTab: NavTab }> = React.memo(({ activeTab }) => {
  switch (activeTab) {
    case 'panic': return <PanicTapCrisis />;
    case 'ai': return <AIGuardedSupport />;
    case 'coping': return <CopingToolkit />;
    case 'education': return <EducationalHub />;
    case 'caregiver': return <CaregiverMode />;
    case 'security': return <SecurityPrivacyCenter />;
    case 'tests': return <SecurityTestSuite />;
    case 'threat_model': return <ThreatModelDocs />;
    case 'mobile_demo': return <MobileDemoView />;
    default: return <PanicTapCrisis />;
  }
});

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('panic');
  const [isCaregiverView, setIsCaregiverView] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const [session, setSession] = useState<UserSession>(() => {
    const saved = localStorage.getItem('aegis_user_session');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        /* ignore */
      }
    }
    return {
      isAuthenticated: true,
      role: 'patient',
      displayName: 'Patient Session (Zero-Knowledge)',
      loginTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  });

  useEffect(() => {
    DataRetentionManager.enforceAutoExpiration();
  }, []);

  const handleOpenAuth = useCallback(() => setIsAuthModalOpen(true), []);
  const handleCloseAuth = useCallback(() => setIsAuthModalOpen(false), []);

  return (
    <div id="aegis-app-root" className="min-h-screen bg-slate-100 text-slate-900 font-sans antialiased selection:bg-red-500 selection:text-white flex flex-col justify-between">
      <div id="aegis-top-content-wrapper">
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isCaregiverView={isCaregiverView}
          setIsCaregiverView={setIsCaregiverView}
          session={session}
          onOpenAuth={handleOpenAuth}
        />
        <AuthModal
          session={session}
          setSession={setSession}
          isOpen={isAuthModalOpen}
          onClose={handleCloseAuth}
        />
        
        <main id="aegis-main-container" className="px-4 sm:px-6 lg:px-8 py-8">
          <TabContent activeTab={activeTab} />
        </main>
      </div>

      <footer id="aegis-app-footer" className="bg-slate-900 text-slate-400 text-xs py-6 border-t border-slate-800">
        <div id="footer-inner-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div id="footer-branding-group" className="space-y-1 text-center sm:text-left">
            <p id="footer-brand" className="font-extrabold text-slate-200 text-sm">AegisRecovery HIPAA-Aligned Recovery Support Platform</p>
            <p id="footer-disclaimer" className="text-[11px] text-slate-400">
              Emergency Disclaimer: AegisRecovery is a digital recovery support platform and does NOT replace emergency medical services or acute psychiatric care. If you or someone you know is in immediate medical danger, call 911 or dial 988 immediately.
            </p>
          </div>
          <div id="footer-security-badges" className="flex items-center gap-3 shrink-0">
            <span id="footer-badge-988" className="px-2.5 py-1 bg-red-950 text-red-300 border border-red-800/40 font-bold rounded-lg text-[10px]">
              988 Lifeline Integrated
            </span>
            <span id="footer-badge-aes" className="px-2.5 py-1 bg-slate-800 text-slate-300 font-mono rounded-lg text-[10px]">
              AES-GCM 256 E2EE
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
