import { ConsentSetting, ConsentAuditRecord } from '../types';
import { CryptoEngine } from './cryptoEngine';
import { logger } from './logger';

const CONSENT_STORAGE_KEY = 'aegis_consent_settings';
const CONSENT_AUDIT_KEY = 'aegis_consent_audit_ledger';

const DEFAULT_CONSENT: ConsentSetting[] = [
  {
    id: 'location',
    label: 'Emergency Location Access',
    description: 'Allow sending optional GPS coordinates during acute crisis alerts to contacts/hotlines.',
    granted: false,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'caregiver',
    label: 'Caregiver Real-time Visibility',
    description: 'Allow designated caregiver/support contact to view safety status and panic pings.',
    granted: true,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'personalization',
    label: 'Store History for Recovery Personalization',
    description: 'Allow local storage of craving logs and triggers to personalize grounding scripts.',
    granted: true,
    lastUpdated: new Date().toISOString(),
  },
];

export class ConsentManager {
  public static getConsentSettings(): ConsentSetting[] {
    try {
      const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      logger.warn('Failed to parse consent settings from storage');
    }
    return DEFAULT_CONSENT;
  }

  public static async updateConsent(
    settingId: 'location' | 'caregiver' | 'personalization',
    granted: boolean,
    actor = 'patient'
  ): Promise<{ settings: ConsentSetting[]; record: ConsentAuditRecord }> {
    const current = this.getConsentSettings();
    const updated = current.map((item) =>
      item.id === settingId
        ? { ...item, granted, lastUpdated: new Date().toISOString() }
        : item
    );

    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(updated));

    const timestamp = new Date().toISOString();
    const hashPayload = `${settingId}:${granted}:${timestamp}:${actor}`;
    const hash = await CryptoEngine.hashString(hashPayload);

    const record: ConsentAuditRecord = {
      id: `consent_rec_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      settingId,
      granted,
      timestamp,
      actor,
      hash,
    };

    const auditLedger = this.getConsentAuditLedger();
    auditLedger.unshift(record);
    localStorage.setItem(CONSENT_AUDIT_KEY, JSON.stringify(auditLedger));

    logger.audit(`Consent updated: ${settingId} set to ${granted}`, 'consent_change');

    return { settings: updated, record };
  }

  public static getConsentAuditLedger(): ConsentAuditRecord[] {
    try {
      const stored = localStorage.getItem(CONSENT_AUDIT_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      logger.warn('Failed to parse consent audit ledger');
    }
    return [];
  }

  public static isGranted(settingId: 'location' | 'caregiver' | 'personalization'): boolean {
    const settings = this.getConsentSettings();
    const item = settings.find((s) => s.id === settingId);
    return item ? item.granted : false;
  }
}
