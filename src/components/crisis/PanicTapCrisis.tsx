import React, { useState, useCallback, useMemo } from 'react';
import { ShieldAlert, Phone, MessageSquare, AlertCircle, Sparkles, Copy, Check, HeartHandshake, MapPin, ExternalLink, Activity } from 'lucide-react';
import { CLINICIAN_HOTLINES } from '../../data/hotlines';
import { CLINICIAN_FALLBACK_SCRIPTS } from '../../guardrails/fallbackScripts';
import { ConsentManager } from '../../security/consentManager';
import { AuditLogStore } from '../../security/auditLogStore';
import { NaloxoneGuideModal } from './NaloxoneGuideModal';

const PANIC_OPTIONS = [
  {
    id: 'overdose',
    icon: ShieldAlert,
    severity: 'CRITICAL 911',
    title: 'Overdose / Breathing Emergency',
    desc: 'Unresponsive person, slow breathing, or suspected overdose. Call 911 + Narcan guide.',
    color: 'red'
  },
  {
    id: 'craving',
    icon: AlertCircle,
    severity: 'HIGH URGE',
    title: 'Severe Craving / Relapse Urge',
    desc: 'Intense physical or emotional wave to use. Launch 15-min Urge Surfing protocol.',
    color: 'amber'
  },
  {
    id: 'panic',
    icon: Sparkles,
    severity: 'ANXIETY',
    title: 'Panic Attack / Overwhelmed',
    desc: 'Racing heart, dizziness, acute distress. Launch 5-4-3-2-1 Sensory Decontamination.',
    color: 'indigo'
  },
  {
    id: 'environment',
    icon: HeartHandshake,
    severity: 'EXIT SCRIPT',
    title: 'Unsafe Environment / Pressured',
    desc: 'Surrounded by triggers or peer pressure. Zero-guilt exit strategy & excuse line.',
    color: 'emerald'
  },
  {
    id: 'caregiver',
    icon: Phone,
    severity: 'ALERT PING',
    title: 'Ping Designated Caregiver',
    desc: 'Send immediate, non-stigmatizing emergency check-in message to support contact.',
    color: 'purple'
  }
] as const;

export const PanicTapCrisis: React.FC = () => {
  const [selectedScriptKey, setSelectedScriptKey] = useState<string | null>(null);
  const [copiedAlert, setCopiedAlert] = useState(false);
  const [isNaloxoneOpen, setIsNaloxoneOpen] = useState(false);
  const [locationPacket, setLocationPacket] = useState<string | null>(null);

  const locationConsentGranted = useMemo(() => ConsentManager.isGranted('location'), []);

  const handlePanicTap = useCallback((key: string) => {
    setSelectedScriptKey(key);
    if (key === 'overdose') {
      setIsNaloxoneOpen(true);
    }
    if (locationConsentGranted) {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const locStr = `GPS: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
            setLocationPacket(locStr);
          },
          () => {
            setLocationPacket('GPS: Location unavailable');
          },
          { timeout: 3000 }
        );
      }
    } else {
      setLocationPacket('GPS: Location sharing disabled by patient consent settings');
    }

    AuditLogStore.addEntry(
      'patient',
      `Triggered Crisis Panic Tap: ${key.toUpperCase()}`,
      `Accessed clinician crisis script for ${key}. Location packet status: ${locationConsentGranted ? 'Included' : 'Revoked'}`,
      'crisis_transcript'
    );
  }, [locationConsentGranted]);

  const currentScript = useMemo(() => selectedScriptKey ? CLINICIAN_FALLBACK_SCRIPTS[selectedScriptKey] : null, [selectedScriptKey]);

  const generateCaregiverSMS = useCallback(() => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let msg = `🚨 URGE/CRISIS ALERT: Patient has tapped the '${selectedScriptKey}' emergency button at ${time}.`;
    msg += `

Location Data: ${locationPacket || 'Resolving...'}`;
    msg += `

Please check in immediately.`;
    return msg;
  }, [selectedScriptKey, locationPacket]);

  const copyEmergencyAlert = useCallback(() => {
    navigator.clipboard.writeText(generateCaregiverSMS());
    setCopiedAlert(true);
    setTimeout(() => setCopiedAlert(false), 3000);
  }, [generateCaregiverSMS]);

  return (
    <div id="panic-tap-container" className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Primary Panic Button Grid */}
      <div id="panic-grid-section" className="space-y-4">
        <div id="panic-section-header-box" className="flex items-center justify-between">
          <h2 id="panic-section-heading" className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Activity className="w-5 h-5 text-red-600" />
            Tap Your Current Crisis Scenario
          </h2>
          <span id="panic-section-subtext" className="text-xs text-slate-500">Tap for instant grounding steps</span>
        </div>
        
        <div id="panic-tap-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PANIC_OPTIONS.map(({ id, icon: Icon, severity, title, desc, color }) => (
            <button
              key={id}
              id={`panic-tap-${id}`}
              onClick={() => handlePanicTap(id)}
              aria-label={title}
              className={`p-5 rounded-2xl border text-left transition-all ${
                selectedScriptKey === id
                  ? `bg-${color}-50 border-${color}-600 shadow-md ring-2 ring-${color}-500/20`
                  : `bg-white border-${color}-200 hover:border-${color}-400 hover:bg-${color}-50/50`
              }`}
            >
              <div id={`tap-${id}-header`} className="flex items-center justify-between mb-2">
                <span id={`tap-${id}-badge`} className={`p-2.5 bg-${color}-100 text-${color}-700 rounded-xl`}>
                  <Icon className="w-6 h-6" />
                </span>
                <span id={`tap-${id}-severity`} className={`px-2 py-0.5 bg-${color}-${id==='craving'?'500':'600'} text-white text-[10px] ${id==='overdose'?'font-extrabold':'font-bold'} rounded-md`}>{severity}</span>
              </div>
              <h3 id={`tap-${id}-title`} className="text-base font-bold text-slate-900">{title}</h3>
              <p id={`tap-${id}-desc`} className="text-xs text-slate-600 mt-1">{desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Clinician Script Output Panel */}
      {currentScript && (
        <div id="active-script-card" className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900 shadow-xl space-y-6">
          <div id="script-card-header" className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <span id="script-verified-tag" className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-md mb-1">
                Clinician Verified Protocol
              </span>
              <h3 id="script-card-title" className="text-xl font-extrabold text-slate-900">{currentScript.title}</h3>
            </div>
            <button
              id="clear-script-btn"
              onClick={() => setSelectedScriptKey(null)}
              aria-label="Close Script"
              className="text-xs text-slate-500 hover:text-slate-800 underline"
            >
              Close Script
            </button>
          </div>

          <div id="script-steps-list" className="space-y-3">
            {currentScript.steps.map((step, idx) => (
              <div id={`script-step-${idx}`} key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 leading-relaxed">
                {step}
              </div>
            ))}
          </div>

          <div id="script-mantra-box" className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl">
            <span id="script-mantra-label" className="text-[10px] font-extrabold uppercase text-emerald-800 tracking-wider">Grounding Affirmation</span>
            <p id="script-mantra-text" className="text-sm font-bold text-emerald-950 mt-0.5 italic">&quot;{currentScript.groundingMantra}&quot;</p>
          </div>

          {/* Location packet indicator if applicable */}
          <div id="script-location-packet-info" className="p-3 bg-slate-100 rounded-xl text-xs text-slate-600 flex items-center justify-between">
            <span id="script-location-text" className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-4 h-4 text-slate-500" />
              {locationPacket || (locationConsentGranted ? 'Resolving GPS...' : 'Location sharing disabled')}
            </span>
            <span id="script-location-status" className="text-[10px] font-bold text-slate-500">
              {locationConsentGranted ? 'Consent Active' : 'Consent Off'}
            </span>
          </div>

          {/* Emergency Alert Packet Generator */}
          <div id="script-caregiver-alert-builder" className="pt-2 border-t border-slate-200 space-y-3">
            <h4 id="script-alert-builder-heading" className="text-xs font-bold text-slate-900 uppercase tracking-wider">Generated Emergency Alert Packet</h4>
            <div id="script-alert-message-box" className="p-3 bg-slate-900 text-slate-100 rounded-xl text-xs font-mono break-all leading-relaxed">
              {generateCaregiverSMS()}
            </div>
            
            <button
              id="copy-alert-packet-btn"
              onClick={copyEmergencyAlert}
              aria-label="Copy Emergency Packet"
              className="w-full sm:w-auto px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              {copiedAlert ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copiedAlert ? 'Copied Emergency Packet!' : 'Copy Emergency Packet to Clipboard'}
            </button>
          </div>
        </div>
      )}

      {/* Hardcoded Hotline Directory */}
      <div id="hotline-directory-section" className="space-y-4">
        <div id="hotline-section-header" className="flex items-center justify-between">
          <h2 id="hotline-directory-heading" className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Phone className="w-5 h-5 text-emerald-600" />
            Hardcoded Clinician Hotline Directory (24/7)
          </h2>
          <span id="hotline-privacy-tag" className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
            Zero Logged Calls • Direct Device Dialing
          </span>
        </div>
        
        <div id="hotline-cards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CLINICIAN_HOTLINES.map((hotline) => (
            <div
              id={`hotline-card-${hotline.id}`}
              key={hotline.id}
              className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div id={`hotline-info-${hotline.id}`} className="space-y-2">
                <div id={`hotline-badge-row-${hotline.id}`} className="flex items-center justify-between">
                  <span id={`hotline-category-${hotline.id}`} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-bold rounded uppercase">
                    {hotline.category}
                  </span>
                  <span id={`hotline-availability-${hotline.id}`} className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> 24/7 Free
                  </span>
                </div>
                <h3 id={`hotline-name-${hotline.id}`} className="text-base font-bold text-slate-900">{hotline.name}</h3>
                <p id={`hotline-desc-${hotline.id}`} className="text-xs text-slate-600 leading-relaxed">{hotline.description}</p>
              </div>
              
              <div id={`hotline-actions-${hotline.id}`} className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
                <a
                  id={`hotline-dial-${hotline.id}`}
                  href={`tel:${hotline.phone.replace(/[^0-9]/g, '')}`}
                  className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl text-center flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" /> Call {hotline.phone}
                </a>
                {hotline.textOption && (
                  <a
                    id={`hotline-text-${hotline.id}`}
                    href={`sms:${hotline.phone.replace(/[^0-9]/g, '')}`}
                    className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl flex items-center justify-center gap-1 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-slate-600" /> Text
                  </a>
                )}
                {hotline.website && (
                  <a
                    id={`hotline-site-${hotline.id}`}
                    href={hotline.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"
                    title="Official Website"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <NaloxoneGuideModal isOpen={isNaloxoneOpen} onClose={() => setIsNaloxoneOpen(false)} />
    </div>
  );
};
