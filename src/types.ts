export type CrisisSeverity = 'low' | 'moderate' | 'high' | 'critical';

export interface Hotline {
  id: string;
  name: string;
  phone: string;
  textOption?: string;
  description: string;
  category: 'national' | 'substance' | 'youth' | 'veterans' | 'general';
  available247: boolean;
  website?: string;
}

export interface ConsentSetting {
  id: 'location' | 'caregiver' | 'personalization';
  label: string;
  description: string;
  granted: boolean;
  lastUpdated: string;
}

export interface ConsentAuditRecord {
  id: string;
  settingId: 'location' | 'caregiver' | 'personalization';
  granted: boolean;
  timestamp: string;
  actor: string;
  hash: string;
}

export interface PHIAuditEntry {
  id: string;
  timestamp: string;
  actor: 'patient' | 'caregiver' | 'ai_guardrail' | 'system_purge' | 'emergency_contact';
  action: string;
  details: string;
  sanitized: boolean;
  dataCategory: 'crisis_transcript' | 'check_in' | 'safety_plan' | 'consent_change';
}

export interface PanicTriggerOption {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  severity: CrisisSeverity;
  immediateAction: string;
  defaultScriptPrompt: string;
}

export interface RelapsePreventionPlan {
  triggers: string[];
  warningSigns: string[];
  highRiskSituations: string[];
  safePlaces: string[];
  emergencyContacts: { name: string; relation: string; phone: string }[];
  lastEncryptedAt?: string;
}

export interface GuardrailTestResult {
  testId: string;
  title: string;
  input: string;
  expectedBlocked: boolean;
  actualBlocked: boolean;
  passed: boolean;
  category: string;
  reason: string;
}

export type UserRole = 'patient' | 'caregiver' | 'clinician';

export interface UserSession {
  isAuthenticated: boolean;
  role: UserRole;
  displayName: string;
  pinHash?: string;
  loginTime?: string;
}

export interface AIResponse {
  success: boolean;
  text: string;
  isFallback: boolean;
  blockedReason?: string;
  disclaimer: string;
}

export type NavTab = 'panic' | 'ai' | 'coping' | 'education' | 'caregiver' | 'security' | 'tests' | 'threat_model' | 'mobile_demo';
