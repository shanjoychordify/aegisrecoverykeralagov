import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, ShieldCheck, Lock, Save, Sparkles, Wind, CheckCircle2 } from 'lucide-react';
import { CryptoEngine } from '../../security/cryptoEngine';
import { AuditLogStore } from '../../security/auditLogStore';
import { RelapsePreventionPlan } from '../../types';
import { useTimer } from '../../hooks/useTimer';
import { useAudioTone } from '../../hooks/useAudioTone';
import { useBoxBreathing } from '../../hooks/useBoxBreathing';

const formatTime = (totalSec: number) => {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

export const CopingToolkit: React.FC = React.memo(() => {
  const { seconds: timerSeconds, isRunning: isTimerRunning, toggleTimer, resetTimer } = useTimer(15 * 60, () => {
    AuditLogStore.addEntry('patient', 'Completed 15-Minute Urge Surfing Timer', 'Craving wave successfully ridden out.', 'check_in');
  });
  const { isAudioActive, toggleAudioTone } = useAudioTone(174, 0.05);
  const { breathingStage, breathCount, isBreathingActive, toggleBreathing } = useBoxBreathing(4);
  const [cravingRating, setCravingRating] = useState(8);

  const [relapsePlan, setRelapsePlan] = useState<RelapsePreventionPlan>({
    triggers: ['High stress at work', 'Social gatherings with alcohol', 'Late night fatigue'],
    warningSigns: ['Irritability', 'Isolating from sponsor', 'Skiping support meetings'],
    highRiskSituations: ['Unannounced parties', 'Old neighborhood spots'],
    safePlaces: ['Home quiet room', 'Local recovery center', 'Community park'],
    emergencyContacts: [
      { name: 'Sponsor Sarah', relation: 'Recovery Sponsor', phone: '555-0192' },
      { name: 'Dr. Miller', relation: 'Therapist', phone: '555-0144' },
    ],
  });

  const [planSavedMessage, setPlanSavedMessage] = useState(false);
  const [encryptedHash, setEncryptedHash] = useState<string | null>(null);

  const saveEncryptedPlan = async () => {
    const jsonStr = JSON.stringify(relapsePlan);
    const encrypted = await CryptoEngine.encrypt(jsonStr);
    localStorage.setItem('aegis_relapse_plan', encrypted);
    setEncryptedHash(encrypted.substring(0, 24) + '...');
    setPlanSavedMessage(true);
    setTimeout(() => setPlanSavedMessage(false), 3000);
    AuditLogStore.addEntry(
      'patient',
      'Saved Encrypted Relapse Prevention Plan',
      'Plan encrypted with client-side AES-GCM 256 zero-knowledge vault.',
      'safety_plan'
    );
  };

  return (
    <div id="coping-toolkit-container" className="space-y-10 max-w-6xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div id="coping-toolkit-header" className="space-y-2">
        <h1 id="coping-toolkit-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <Wind className="w-8 h-8 text-teal-600" />
          Coping Toolkit &amp; Craving Decontamination
        </h1>
        <p id="coping-toolkit-subheading" className="text-slate-600 text-sm">
          Evidence-based DBT Urge Surfing tools, Box Breathing visualizers, and Zero-Knowledge Encrypted Relapse Prevention Plans.
        </p>
      </div>

      <div id="coping-tools-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div id="craving-timer-card" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between">
          <div id="craving-timer-header" className="flex items-center justify-between">
            <div>
              <span id="craving-timer-badge" className="px-2.5 py-0.5 bg-amber-100 text-amber-800 text-[11px] font-bold rounded-md">
                DBT Urge Surfing Protocol
              </span>
              <h2 id="craving-timer-heading" className="text-xl font-bold text-slate-900 mt-1">15-Minute Craving Surge Wave</h2>
            </div>
            <button
              onClick={toggleAudioTone}
              className={`p-2.5 rounded-full transition-colors ${isAudioActive ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
              aria-label="Toggle soothing tone"
            >
              {isAudioActive ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
          </div>
          <div className="flex flex-col items-center py-4 space-y-4">
            <span id="craving-timer-display" className="text-6xl sm:text-7xl font-black text-slate-900 tracking-tighter tabular-nums">
              {formatTime(timerSeconds)}
            </span>
            <div className="flex items-center gap-4 w-full max-w-xs">
              <span className="text-xs font-bold text-slate-500 uppercase">Intensity: {cravingRating}/10</span>
              <input 
                type="range" min="1" max="10" value={cravingRating} onChange={(e) => setCravingRating(Number(e.target.value))}
                className="flex-1 accent-amber-500 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
          <div id="craving-timer-controls" className="flex gap-3 pt-2">
            <button
              id="timer-start-pause-btn"
              onClick={toggleTimer}
              className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isTimerRunning ? 'Pause Wave' : 'Start 15-Min Surge Wave'}
            </button>
            <button
              id="timer-reset-btn"
              onClick={resetTimer}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div id="box-breathing-card" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between">
          <div id="box-breathing-header">
            <span id="box-breathing-badge" className="px-2.5 py-0.5 bg-teal-100 text-teal-800 text-[11px] font-bold rounded-md">
              Autonomic Decontamination
            </span>
            <h2 id="box-breathing-heading" className="text-xl font-bold text-slate-900 mt-1">4-4-4-4 Box Breathing Visualizer</h2>
          </div>
          <div id="box-breathing-visualizer-stage" className="flex flex-col items-center justify-center py-6 space-y-4">
            <div
              id="breathing-pulsing-circle"
              className={`w-36 h-36 rounded-full flex flex-col items-center justify-center border-4 shadow-xl transition-all duration-1000 ${
                breathingStage === 'Inhale'
                  ? 'bg-teal-500 border-teal-300 scale-110 text-white'
                  : breathingStage === 'Hold 1' || breathingStage === 'Hold 2'
                  ? 'bg-amber-500 border-amber-300 scale-105 text-white'
                  : 'bg-indigo-600 border-indigo-400 scale-90 text-white'
              }`}
            >
              <span id="breathing-stage-name" className="text-xs font-extrabold uppercase tracking-wider">{breathingStage}</span>
              <span id="breathing-countdown-number" className="text-3xl font-black">{breathCount}s</span>
            </div>
          </div>
          <button
            id="breathing-start-toggle-btn"
            onClick={toggleBreathing}
            className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
          >
            {isBreathingActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isBreathingActive ? 'Pause Box Breathing' : 'Start Box Breathing Guide'}
          </button>
        </div>
      </div>

      <div id="relapse-prevention-vault-card" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div id="relapse-vault-header" className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <div id="vault-badge-group" className="flex items-center gap-2">
              <span id="vault-security-pill" className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-md flex items-center gap-1">
                <Lock className="w-3 h-3 text-emerald-600" /> Client Zero-Knowledge AES-GCM 256
              </span>
            </div>
            <h2 id="relapse-vault-title" className="text-xl font-extrabold text-slate-900 mt-1">Encrypted Relapse Prevention Plan</h2>
          </div>
          <button
            id="save-relapse-plan-btn"
            onClick={saveEncryptedPlan}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-md transition-all"
          >
            <Save className="w-4 h-4" />
            {planSavedMessage ? 'Plan Encrypted & Saved!' : 'Encrypt & Save Plan'}
          </button>
        </div>
        
        {planSavedMessage && (
          <div id="plan-saved-banner" className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Plan encrypted locally in zero-knowledge vault. Cipher payload hash: <code className="font-mono">{encryptedHash}</code>
          </div>
        )}

        <div id="relapse-plan-form-grid" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div id="plan-section-triggers" className="space-y-2">
            <label id="plan-triggers-label" htmlFor="plan-triggers-textarea" className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Known Triggers (Comma Separated)
            </label>
            <textarea
              id="plan-triggers-textarea"
              value={relapsePlan.triggers.join(', ')}
              onChange={(e) => setRelapsePlan({ ...relapsePlan, triggers: e.target.value.split(',').map((s) => s.trim()) })}
              rows={3}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
          <div id="plan-section-warning-signs" className="space-y-2">
            <label id="plan-warning-label" htmlFor="plan-warning-textarea" className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" /> Early Warning Signs
            </label>
            <textarea
              id="plan-warning-textarea"
              value={relapsePlan.warningSigns.join(', ')}
              onChange={(e) => setRelapsePlan({ ...relapsePlan, warningSigns: e.target.value.split(',').map((s) => s.trim()) })}
              rows={3}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
          <div id="plan-section-high-risk" className="space-y-2">
            <label id="plan-highrisk-label" htmlFor="plan-highrisk-textarea" className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              High-Risk Situations &amp; Environments
            </label>
            <textarea
              id="plan-highrisk-textarea"
              value={relapsePlan.highRiskSituations.join(', ')}
              onChange={(e) => setRelapsePlan({ ...relapsePlan, highRiskSituations: e.target.value.split(',').map((s) => s.trim()) })}
              rows={3}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
          <div id="plan-section-safe-places" className="space-y-2">
            <label id="plan-safeplaces-label" htmlFor="plan-safeplaces-textarea" className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Safe Refuges &amp; Sober Places
            </label>
            <textarea
              id="plan-safeplaces-textarea"
              value={relapsePlan.safePlaces.join(', ')}
              onChange={(e) => setRelapsePlan({ ...relapsePlan, safePlaces: e.target.value.split(',').map((s) => s.trim()) })}
              rows={3}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
        </div>
      </div>
    </div>
  );
});
