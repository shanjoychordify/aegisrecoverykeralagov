import React, { useState } from 'react';
import { Shield, Lock, Trash2, Clock, Check, AlertTriangle, KeyRound } from 'lucide-react';
import { ConsentSetting, ConsentAuditRecord } from '../../types';
import { ConsentManager } from '../../security/consentManager';
import { DataRetentionManager } from '../../security/dataRetentionManager';
import { AuditLogViewer } from './AuditLogViewer';

export const SecurityPrivacyCenter: React.FC = () => {
  const [consentSettings, setConsentSettings] = useState<ConsentSetting[]>(ConsentManager.getConsentSettings());
  const [retentionDays, setRetentionDays] = useState<number>(DataRetentionManager.getRetentionDays());
  const [auditLedger, setAuditLedger] = useState<ConsentAuditRecord[]>(ConsentManager.getConsentAuditLedger());
  const [isPurgeModalOpen, setIsPurgeModalOpen] = useState(false);
  const [purgedMessage, setPurgedMessage] = useState(false);
  const [autoExpiredCount, setAutoExpiredCount] = useState<number | null>(null);

  const handleToggleConsent = async (id: 'location' | 'caregiver' | 'personalization') => {
    const item = consentSettings.find((s) => s.id === id);
    if (!item) return;

    const newValue = !item.granted;
    const { settings, record } = await ConsentManager.updateConsent(id, newValue);
    setConsentSettings(settings);
    setAuditLedger([record, ...auditLedger]);
  };

  const handleRetentionChange = (days: number) => {
    setRetentionDays(days);
    DataRetentionManager.setRetentionDays(days);
  };

  const handleRunAutoExpiration = () => {
    const { purgedCount } = DataRetentionManager.enforceAutoExpiration();
    setAutoExpiredCount(purgedCount);
    setTimeout(() => setAutoExpiredCount(null), 4000);
  };

  const handleExecuteMasterPurge = () => {
    DataRetentionManager.purgeAllData();
    setIsPurgeModalOpen(false);
    setPurgedMessage(true);
    setConsentSettings(ConsentManager.getConsentSettings());
    setAuditLedger([]);
    setTimeout(() => setPurgedMessage(false), 5000);
  };

  return (
    <div id="security-privacy-center-container" className="space-y-10 max-w-6xl mx-auto pb-12">
      {/* Hero Header */}
      <div id="security-hero-banner" className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-3">
        <div id="security-badge-group" className="flex items-center gap-2">
          <span id="hipaa-compliance-pill" className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-xs font-bold flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            HIPAA Aligned Security Architecture
          </span>
          <span id="zero-knowledge-pill" className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-xs font-semibold">
            Zero-Knowledge Cryptography
          </span>
        </div>

        <h1 id="security-hero-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Consent, Identity &amp; Encryption Foundation
        </h1>
        <p id="security-hero-desc" className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          You own your health data. All consent parameters are independently revocable, timestamped, and audited. Data is auto-expiring and permanently deletable in one click.
        </p>
      </div>

      {purgedMessage && (
        <div id="purged-success-banner" className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-900 font-bold text-xs flex items-center gap-2">
          <Check className="w-5 h-5 text-emerald-600" />
          MASTER PURGE EXECUTED SUCCESSFULLY: All local PHI, consent logs, and transcripts have been permanently erased from device storage.
        </div>
      )}

      {/* Layered Consent Controls */}
      <div id="layered-consent-section" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div id="consent-section-header" className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div>
            <h2 id="consent-section-heading" className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <KeyRound className="w-6 h-6 text-indigo-600" />
              Layered, Independently-Revocable Consent
            </h2>
            <p id="consent-section-subheading" className="text-xs text-slate-500 mt-0.5">Toggle granular access permissions at any time with instant audit logging.</p>
          </div>
        </div>

        <div id="consent-items-list" className="space-y-4">
          {consentSettings.map((item) => (
            <div
              id={`consent-card-${item.id}`}
              key={item.id}
              className="p-5 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between gap-4 transition-all hover:bg-slate-100/60"
            >
              <div id={`consent-info-${item.id}`} className="space-y-1">
                <div id={`consent-title-row-${item.id}`} className="flex items-center gap-2">
                  <h3 id={`consent-label-${item.id}`} className="text-sm font-bold text-slate-900">{item.label}</h3>
                  <span id={`consent-status-tag-${item.id}`} className={`px-2 py-0.5 text-[10px] font-extrabold rounded ${
                    item.granted ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {item.granted ? 'GRANTED' : 'REVOKED'}
                  </span>
                </div>
                <p id={`consent-desc-${item.id}`} className="text-xs text-slate-600 max-w-xl leading-relaxed">{item.description}</p>
                <span id={`consent-updated-${item.id}`} className="text-[10px] font-mono text-slate-400 block pt-0.5">
                  Last Updated: {new Date(item.lastUpdated).toLocaleString()}
                </span>
              </div>

              {/* Toggle Switch */}
              <button
                id={`toggle-switch-${item.id}`}
                onClick={() => handleToggleConsent(item.id)}
                className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors ${
                  item.granted ? 'bg-emerald-600' : 'bg-slate-300'
                }`}
              >
                <div
                  id={`toggle-knob-${item.id}`}
                  className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform ${
                    item.granted ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Auto-Expiring Retention Settings */}
      <div id="auto-retention-section" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div id="retention-header-row" className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div>
            <h2 id="retention-heading" className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Clock className="w-6 h-6 text-amber-600" />
              Auto-Expiring Sensitive PHI Retention
            </h2>
            <p id="retention-subheading" className="text-xs text-slate-500 mt-0.5">Default 30 days. Transcripts and check-in history automatically purge upon expiry.</p>
          </div>
          <button
            id="run-auto-exp-btn"
            onClick={handleRunAutoExpiration}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors"
          >
            Enforce Purge Rules Now
          </button>
        </div>

        {autoExpiredCount !== null && (
          <div id="auto-exp-count-banner" className="p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs font-bold">
            Auto-Expiration Engine Executed: {autoExpiredCount} expired PHI records purged.
          </div>
        )}

        <div id="retention-controls-grid" className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div id="retention-options-block" className="space-y-2">
            <label id="retention-select-label" htmlFor="retention-days-select" className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Select Retention Expiration Window
            </label>
            <select
              id="retention-days-select"
              value={retentionDays}
              onChange={(e) => handleRetentionChange(parseInt(e.target.value, 10))}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
            >
              <option value={7}>7 Days (High Sensitivity)</option>
              <option value={14}>14 Days</option>
              <option value={30}>30 Days (Recommended HIPAA Default)</option>
              <option value={90}>90 Days</option>
              <option value={0}>Keep Indefinitely (Not Recommended)</option>
            </select>
          </div>

          <div id="retention-status-card" className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
            <span id="retention-rule-label" className="text-[10px] font-extrabold uppercase text-slate-400">Active Rule</span>
            <p id="retention-rule-desc" className="text-xs font-bold text-slate-800">
              {retentionDays === 0 ? 'Indefinite retention active.' : `All records older than ${retentionDays} days are automatically deleted.`}
            </p>
          </div>
        </div>
      </div>

      {/* Master 1-Action Purge Button */}
      <div id="master-purge-card" className="bg-red-50/70 rounded-3xl p-6 sm:p-8 border border-red-200 space-y-4">
        <div id="master-purge-text-block" className="space-y-1">
          <h2 id="master-purge-heading" className="text-lg font-extrabold text-red-950 flex items-center gap-2">
            <Trash2 className="w-5 h-5 text-red-600" />
            One-Action Master &quot;Purge All Data&quot;
          </h2>
          <p id="master-purge-desc" className="text-xs text-red-800 max-w-xl">
            Instantly and permanently erase all encrypted local transcripts, check-in history, relapse plans, and consent settings from this device in one unrecoverable action.
          </p>
        </div>

        <button
          id="open-purge-modal-btn"
          onClick={() => setIsPurgeModalOpen(true)}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-colors"
        >
          Erase All My Data Now
        </button>
      </div>

      {/* Embedded Audit Log Viewer */}
      <AuditLogViewer />

      {/* Master Purge Confirmation Modal */}
      {isPurgeModalOpen && (
        <div id="purge-modal-backdrop" className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div id="purge-modal-container" className="bg-white rounded-3xl max-w-md w-full p-6 space-y-6 shadow-2xl border border-red-200">
            <div id="purge-modal-icon-wrapper" className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div id="purge-modal-text" className="text-center space-y-2">
              <h3 id="purge-modal-title" className="text-lg font-extrabold text-slate-900">Confirm Master Data Purge</h3>
              <p id="purge-modal-desc" className="text-xs text-slate-600 leading-relaxed">
                Are you sure you want to permanently delete ALL PHI, transcripts, relapse plans, and audit logs? This action cannot be undone.
              </p>
            </div>

            <div id="purge-modal-actions" className="flex gap-3 pt-2">
              <button
                id="cancel-purge-btn"
                onClick={() => setIsPurgeModalOpen(false)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl"
              >
                Cancel
              </button>
              <button
                id="confirm-execute-purge-btn"
                onClick={handleExecuteMasterPurge}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md"
              >
                Yes, Erase Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
