import React from 'react';
import { Shield, Lock, FileText, CheckCircle2, Server, Key } from 'lucide-react';

export const ThreatModelDocs: React.FC = () => {
  return (
    <div id="threat-model-docs-container" className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div id="threat-docs-hero" className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-3">
        <div id="threat-docs-badge-row" className="flex items-center gap-2">
          <span id="threat-docs-status-pill" className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-xs font-bold flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-400" /> HIPAA Security Architecture &amp; Threat Model
          </span>
        </div>
        <h1 id="threat-docs-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          System Threat Model &amp; Data Privacy Architecture
        </h1>
        <p id="threat-docs-desc" className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Comprehensive documentation of threat vectors, mitigation controls, encryption keys, and HIPAA Security Rule compliance mapping across AegisRecovery services.
        </p>
      </div>

      {/* Principles Summary */}
      <div id="threat-principles-grid" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div id="principle-card-1" className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div id="p1-icon-row" className="p-2.5 bg-red-100 text-red-600 rounded-xl w-fit">
            <Lock className="w-5 h-5" />
          </div>
          <h2 id="p1-title" className="text-sm font-bold text-slate-900">1. Zero-Knowledge PHI Vault</h2>
          <p id="p1-desc" className="text-xs text-slate-600 leading-relaxed">Personal health information (craving logs, relapse plans, crisis transcripts) is encrypted client-side using AES-GCM 256. Plaintext PHI never reaches backend storage.</p>
        </div>

        <div id="principle-card-2" className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div id="p2-icon-row" className="p-2.5 bg-indigo-100 text-indigo-600 rounded-xl w-fit">
            <Server className="w-5 h-5" />
          </div>
          <h2 id="p2-title" className="text-sm font-bold text-slate-900">2. Stateless Server Guardrails</h2>
          <p id="p2-desc" className="text-xs text-slate-600 leading-relaxed">Backend Express services operate statelessly without logging PHI. All incoming/outgoing GenAI payloads pass pre- and post-execution content filters.</p>
        </div>

        <div id="principle-card-3" className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div id="p3-icon-row" className="p-2.5 bg-emerald-100 text-emerald-600 rounded-xl w-fit">
            <Key className="w-5 h-5" />
          </div>
          <h2 id="p3-title" className="text-sm font-bold text-slate-900">3. Layered Revocable Consent</h2>
          <p id="p3-desc" className="text-xs text-slate-600 leading-relaxed">Location sharing, caregiver visibility, and history storage are governed by independent consent toggles with cryptographically hashed audit ledgers.</p>
        </div>
      </div>

      {/* Threat Matrix Table */}
      <div id="threat-matrix-card" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <h2 id="threat-matrix-heading" className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <FileText className="w-5 h-5 text-indigo-600" />
          Threat Vector Analysis &amp; Mitigation Matrix
        </h2>

        <div id="threat-matrix-table-wrapper" className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table id="threat-matrix-table" className="w-full text-left text-xs">
            <thead id="threat-matrix-head" className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider">
              <tr>
                <th id="tm-th-service" className="p-3">Service / Layer</th>
                <th id="tm-th-asset" className="p-3">Protected Asset</th>
                <th id="tm-th-vector" className="p-3">Threat Vector</th>
                <th id="tm-th-mitigation" className="p-3">Mitigation Control</th>
                <th id="tm-th-hipaa" className="p-3">HIPAA Alignment</th>
              </tr>
            </thead>
            <tbody id="threat-matrix-body" className="divide-y divide-slate-100">
              <tr id="tm-row-1" className="hover:bg-slate-50/80">
                <td id="tm-td-1-service" className="p-3 font-bold text-slate-900">Client Mobile / SPA</td>
                <td id="tm-td-1-asset" className="p-3 text-slate-700">Relapse Plan, Notes</td>
                <td id="tm-td-1-vector" className="p-3 text-red-600 font-medium">Local Device Theft / Memory Inspection</td>
                <td id="tm-td-1-mitigation" className="p-3 text-slate-800">AES-GCM 256 encryption via Web Crypto API with PBKDF2 salt derivation.</td>
                <td id="tm-td-1-hipaa" className="p-3"><span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">§ 164.312(a)(2)(iv)</span></td>
              </tr>

              <tr id="tm-row-2" className="hover:bg-slate-50/80">
                <td id="tm-td-2-service" className="p-3 font-bold text-slate-900">GenAI Endpoint</td>
                <td id="tm-td-2-asset" className="p-3 text-slate-700">Crisis Guidance Output</td>
                <td id="tm-td-2-vector" className="p-3 text-red-600 font-medium">AI Hallucination of Drug Dosage / Sourcing</td>
                <td id="tm-td-2-mitigation" className="p-3 text-slate-800">Server pre- &amp; post-execution deny-list filter blocking dosing, sourcing &amp; facilitation. Fallback to clinician script.</td>
                <td id="tm-td-2-hipaa" className="p-3"><span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">§ 164.312(c)(1)</span></td>
              </tr>

              <tr id="tm-row-3" className="hover:bg-slate-50/80">
                <td id="tm-td-3-service" className="p-3 font-bold text-slate-900">Logging Stream</td>
                <td id="tm-td-3-asset" className="p-3 text-slate-700">Audit Logs &amp; Metrics</td>
                <td id="tm-td-3-vector" className="p-3 text-red-600 font-medium">Accidental PHI Leakage in System Console Logs</td>
                <td id="tm-td-3-mitigation" className="p-3 text-slate-800">Automated regex &amp; keyword PHIRedactor at logger wrapper level. Redacts SSN, phone, email, drugs, GPS.</td>
                <td id="tm-td-3-hipaa" className="p-3"><span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">§ 164.312(b)</span></td>
              </tr>

              <tr id="tm-row-4" className="hover:bg-slate-50/80">
                <td id="tm-td-4-service" className="p-3 font-bold text-slate-900">Caregiver Mode</td>
                <td id="tm-td-4-service" className="p-3 text-slate-700">Patient Safety Feed</td>
                <td id="tm-td-4-vector" className="p-3 text-red-600 font-medium">Unauthorized Caregiver Access post-Revocation</td>
                <td id="tm-td-4-mitigation" className="p-3 text-slate-800">Client and server consent-gated check. Revoking consent cuts feed instantly with audit entry.</td>
                <td id="tm-td-4-hipaa" className="p-3"><span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">§ 164.522(a)</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Data Privacy README Section */}
      <div id="data-privacy-readme-card" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <h2 id="privacy-readme-heading" className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Data Privacy &amp; Zero Third-Party Tracking Statement
        </h2>

        <div id="privacy-readme-body" className="p-5 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-3 leading-relaxed">
          <p id="privacy-p-1">
            <strong>1. No Third-Party Trackers or Ad SDKs:</strong> AegisRecovery contains ZERO third-party tracking scripts, advertising pixels, or telemetry SDKs. No analytics data is shared with social media networks or external ad brokers.
          </p>
          <p id="privacy-p-2">
            <strong>2. Encryption at Rest &amp; Transit:</strong> All communications between the client and server enforce TLS 1.3 minimum. Sensitive notes are encrypted client-side using AES-GCM 256 prior to storage.
          </p>
          <p id="privacy-p-3">
            <strong>3. Auto-Expiring Retention:</strong> Crisis transcripts and check-in history automatically expire after 30 days by default (user-configurable to 7, 14, 30, or 90 days). A 1-action master purge button is provided for immediate data erasure.
          </p>
        </div>
      </div>
    </div>
  );
};
