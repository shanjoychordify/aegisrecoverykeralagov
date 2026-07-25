import React, { useState } from 'react';
import { HeartHandshake, ShieldAlert, Phone, Clock, AlertTriangle, EyeOff, Lock, CheckCircle2 } from 'lucide-react';
import { ConsentManager } from '../../security/consentManager';
import { AuditLogStore } from '../../security/auditLogStore';

export const CaregiverMode: React.FC = () => {
  const [simulatedAlertReceived, setSimulatedAlertReceived] = useState(false);

  const caregiverConsentActive = ConsentManager.isGranted('caregiver');

  const triggerTestAlertReceive = () => {
    setSimulatedAlertReceived(true);
    AuditLogStore.addEntry(
      'caregiver',
      'Received Emergency Panic Alert',
      'Alert ping acknowledged by caregiver view.',
      'check_in'
    );
  };

  return (
    <div id="caregiver-mode-container" className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* Caregiver Hero */}
      <div id="caregiver-hero" className="bg-purple-950 text-white p-6 sm:p-8 rounded-3xl border border-purple-800 shadow-xl space-y-4">
        <div id="caregiver-hero-badge-row" className="flex flex-wrap items-center justify-between gap-3">
          <span id="caregiver-consent-status-pill" className={`inline-flex items-center gap-1.5 px-3 py-1 border rounded-full text-xs font-semibold ${
            caregiverConsentActive
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
              : 'bg-red-500/20 text-red-300 border-red-500/30'
          }`}>
            {caregiverConsentActive ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Lock className="w-3.5 h-3.5 text-red-400" />}
            {caregiverConsentActive ? 'Consent Status: ACTIVE' : 'Consent Status: REVOKED'}
          </span>
          <span id="caregiver-privacy-notice" className="text-xs text-purple-300 font-medium">
            HIPAA Consent-Gated Access
          </span>
        </div>

        <div id="caregiver-hero-text-block" className="space-y-2">
          <h1 id="caregiver-hero-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2">
            <HeartHandshake className="w-7 h-7 text-purple-300" />
            Caregiver Companion Dashboard
          </h1>
          <p id="caregiver-hero-desc" className="text-purple-200 text-sm max-w-2xl leading-relaxed">
            Real-time safety visibility for designated family members, sponsors, and caregivers. Patient maintains total control and can revoke access at any time with zero friction.
          </p>
        </div>
      </div>

      {/* Consent Gated Check */}
      {!caregiverConsentActive ? (
        <div id="caregiver-access-revoked-card" className="bg-white rounded-3xl p-8 border-2 border-red-200 shadow-lg space-y-6 text-center">
          <div id="caregiver-revoked-icon-wrapper" className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
            <EyeOff className="w-8 h-8" />
          </div>
          <div id="caregiver-revoked-text-block" className="space-y-2 max-w-md mx-auto">
            <h2 id="caregiver-revoked-heading" className="text-xl font-extrabold text-slate-900">Caregiver Visibility Revoked by Patient</h2>
            <p id="caregiver-revoked-body" className="text-xs text-slate-600 leading-relaxed">
              The patient has disabled Caregiver Real-time Visibility in their privacy settings. Per HIPAA and Aegis security rules, no check-in status or location data is accessible.
            </p>
          </div>
          <div id="caregiver-revoked-audit-box" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-500 font-mono inline-block">
            Audit Ledger Entry: Consent Revoked by Patient • Action Logged
          </div>
        </div>
      ) : (
        <div id="caregiver-active-dashboard" className="space-y-6">
          {/* Emergency Alert Receiver Callout */}
          <div id="caregiver-alert-receiver-card" className="bg-white rounded-3xl p-6 border border-purple-200 shadow-sm space-y-4">
            <div id="alert-receiver-header" className="flex items-center justify-between">
              <h2 id="alert-receiver-heading" className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-purple-600" />
                Emergency Panic Ping Listener
              </h2>
              <button
                id="simulate-incoming-alert-btn"
                onClick={triggerTestAlertReceive}
                className="px-3 py-1 bg-purple-100 hover:bg-purple-200 text-purple-900 font-bold text-xs rounded-lg transition-colors"
              >
                Simulate Incoming Panic Ping
              </button>
            </div>

            {simulatedAlertReceived && (
              <div id="incoming-alert-banner" className="p-4 bg-red-50 border-l-4 border-red-600 rounded-r-2xl space-y-3">
                <div id="incoming-alert-title-row" className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <h3 id="incoming-alert-title" className="text-sm font-bold text-red-900">CRISIS ALERT RECEIVED FROM PATIENT</h3>
                </div>
                <p id="incoming-alert-body" className="text-xs text-red-800 font-medium">
                  &quot;AEGIS REQUISITION ALERT: I am experiencing an acute craving wave and requested emergency support script.&quot;
                </p>
                <div id="incoming-alert-actions" className="flex gap-3 pt-1">
                  <a id="caregiver-call-patient-btn" href="tel:5550192" className="px-4 py-2 bg-red-600 text-white font-bold text-xs rounded-xl hover:bg-red-700 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" /> Call Patient Immediately
                  </a>
                  <button id="caregiver-ack-btn" onClick={() => setSimulatedAlertReceived(false)} className="px-4 py-2 bg-slate-200 text-slate-800 font-bold text-xs rounded-xl">
                    Acknowledge
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Real-time Check-in Feed */}
          <div id="caregiver-checkin-feed-card" className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h2 id="caregiver-feed-heading" className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-slate-600" />
              Patient Check-In &amp; Grounding Activity Feed
            </h2>

            <div id="caregiver-feed-list" className="space-y-3">
              <div id="feed-item-1" className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-start justify-between">
                <div>
                  <span id="feed-item-1-badge" className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded">Check-In Safe</span>
                  <h3 id="feed-item-1-title" className="text-xs font-bold text-slate-900 mt-1">Completed 15-Minute Urge Surfing Wave</h3>
                  <p id="feed-item-1-desc" className="text-xs text-slate-500">Craving intensity reduced from 8/10 to 3/10.</p>
                </div>
                <span id="feed-item-1-time" className="text-[10px] font-mono text-slate-400">12 mins ago</span>
              </div>

              <div id="feed-item-2" className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-start justify-between">
                <div>
                  <span id="feed-item-2-badge" className="px-2 py-0.5 bg-indigo-100 text-indigo-800 text-[10px] font-bold rounded">Grounding</span>
                  <h3 id="feed-item-2-title" className="text-xs font-bold text-slate-900 mt-1">Completed 4-4-4-4 Box Breathing Session</h3>
                  <p id="feed-item-2-desc" className="text-xs text-slate-500">Autonomic regulation session completed.</p>
                </div>
                <span id="feed-item-2-time" className="text-[10px] font-mono text-slate-400">1 hour ago</span>
              </div>

              <div id="feed-item-3" className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-start justify-between">
                <div>
                  <span id="feed-item-3-badge" className="px-2 py-0.5 bg-slate-200 text-slate-800 text-[10px] font-bold rounded">Vault Update</span>
                  <h3 id="feed-item-3-title" className="text-xs font-bold text-slate-900 mt-1">Updated Encrypted Relapse Prevention Plan</h3>
                  <p id="feed-item-3-desc" className="text-xs text-slate-500">Zero-knowledge AES-GCM vault payload updated.</p>
                </div>
                <span id="feed-item-3-time" className="text-[10px] font-mono text-slate-400">3 hours ago</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
