import React, { useState, useEffect } from 'react';
import { Lock, Unlock, Shield, KeyRound, CheckCircle2, UserCheck, X } from 'lucide-react';
import { UserRole, UserSession } from '../../types';
import { AuditLogStore } from '../../security/auditLogStore';

interface AuthModalProps {
  session: UserSession;
  setSession: React.Dispatch<React.SetStateAction<UserSession>>;
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ session, setSession, isOpen, onClose }) => {
  const [pinInput, setPinInput] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>(session.role);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccessMsg, setAuthSuccessMsg] = useState<string | null>(null);

  const existingPin = localStorage.getItem('aegis_user_pin');

  useEffect(() => {
    setSelectedRole(session.role);
  }, [session.role]);

  if (!isOpen) return null;

  const handleAuthenticate = () => {
    setAuthError(null);

    if (existingPin) {
      if (pinInput !== existingPin) {
        setAuthError('Incorrect Security PIN. Please try again.');
        return;
      }
    } else {
      if (pinInput.length < 4) {
        setAuthError('Please set a 4-digit security PIN for session lock.');
        return;
      }
      localStorage.setItem('aegis_user_pin', pinInput);
    }

    const roleNameMap: Record<UserRole, string> = {
      patient: 'Patient Session (Zero-Knowledge)',
      caregiver: 'Designated Caregiver View',
      clinician: 'Clinician Auditor View',
    };

    const newSession: UserSession = {
      isAuthenticated: true,
      role: selectedRole,
      displayName: roleNameMap[selectedRole],
      loginTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setSession(newSession);
    localStorage.setItem('aegis_user_session', JSON.stringify(newSession));

    AuditLogStore.addEntry(
      selectedRole === 'patient' ? 'patient' : selectedRole === 'caregiver' ? 'caregiver' : 'patient',
      'Authenticated Session Lock',
      `Session authenticated as ${selectedRole.toUpperCase()} with security PIN verification.`,
      'consent_change'
    );

    setAuthSuccessMsg(`Successfully authenticated as ${selectedRole.toUpperCase()}`);
    setTimeout(() => {
      setAuthSuccessMsg(null);
      onClose();
    }, 1200);
  };

  const handleLockSession = () => {
    const lockedSession: UserSession = {
      isAuthenticated: false,
      role: 'patient',
      displayName: 'Locked Vault Session',
    };
    setSession(lockedSession);
    localStorage.removeItem('aegis_user_session');
    setPinInput('');
    AuditLogStore.addEntry('patient', 'Session Locked', 'User locked health vault session.', 'consent_change');
    onClose();
  };

  return (
    <div id="auth-modal-backdrop" className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div id="auth-modal-card" className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 relative">
        <button
          id="close-auth-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div id="auth-modal-header" className="space-y-2 text-center">
          <div id="auth-icon-badge" className="w-14 h-14 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
            <KeyRound className="w-7 h-7" />
          </div>
          <h2 id="auth-modal-title" className="text-xl font-extrabold text-slate-900">
            {session.isAuthenticated ? 'Authenticated Session Guard' : 'Unlock Health Vault Session'}
          </h2>
          <p id="auth-modal-subtitle" className="text-xs text-slate-500">
            HIPAA-aligned local authentication &amp; role-based access control.
          </p>
        </div>

        {authSuccessMsg ? (
          <div id="auth-success-alert" className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold text-center flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" /> {authSuccessMsg}
          </div>
        ) : (
          <div id="auth-modal-body" className="space-y-5">
            {/* Role Selection */}
            <div id="auth-role-select-group" className="space-y-2">
              <label id="auth-role-label" className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                Select Session Identity &amp; Role:
              </label>
              <div id="auth-role-options" className="grid grid-cols-3 gap-2">
                {(['patient', 'caregiver', 'clinician'] as UserRole[]).map((role) => (
                  <button
                    id={`auth-role-btn-${role}`}
                    key={role}
                    onClick={() => setSelectedRole(role)}
                    className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-center flex flex-col items-center gap-1 ${
                      selectedRole === role
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <UserCheck className="w-4 h-4" />
                    {role.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* PIN Input */}
            <div id="auth-pin-group" className="space-y-2">
              <label id="auth-pin-label" htmlFor="auth-pin-input" className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center justify-between">
                <span>{existingPin ? 'Enter Security Passcode / PIN:' : 'Set New 4-Digit Security PIN:'}</span>
                <span className="text-[10px] text-indigo-600 font-mono">Zero-Knowledge Key</span>
              </label>
              <div id="auth-pin-input-wrapper" className="relative">
                <input
                  id="auth-pin-input"
                  type="password"
                  maxLength={6}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="••••"
                  className="w-full text-center text-2xl font-mono tracking-widest py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            {authError && (
              <p id="auth-error-msg" className="text-xs font-bold text-red-600 text-center">{authError}</p>
            )}

            {/* Action Buttons */}
            <div id="auth-actions-group" className="space-y-2 pt-2">
              <button
                id="authenticate-submit-btn"
                onClick={handleAuthenticate}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors"
              >
                <Unlock className="w-4 h-4 text-emerald-400" />
                {session.isAuthenticated ? 'Switch Role / Re-Authenticate' : 'Authenticate & Unlock Vault'}
              </button>

              {session.isAuthenticated && (
                <button
                  id="lock-session-now-btn"
                  onClick={handleLockSession}
                  className="w-full py-2.5 bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs rounded-xl border border-red-200 flex items-center justify-center gap-2 transition-colors"
                >
                  <Lock className="w-3.5 h-3.5" /> Lock Vault Session Now
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
