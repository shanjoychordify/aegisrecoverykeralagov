import { AuditLogStore } from './auditLogStore';
import { logger } from './logger';

const RETENTION_DAYS_KEY = 'aegis_retention_days_setting';

export class DataRetentionManager {
  public static getRetentionDays(): number {
    const val = localStorage.getItem(RETENTION_DAYS_KEY);
    return val ? parseInt(val, 10) : 30; // Default 30 days
  }

  public static setRetentionDays(days: number): void {
    localStorage.setItem(RETENTION_DAYS_KEY, days.toString());
    AuditLogStore.addEntry(
      'patient',
      `Updated Data Retention Window to ${days} days`,
      `Auto-expiration rule updated. Records older than ${days} days will be purged.`,
      'consent_change'
    );
  }

  public static enforceAutoExpiration(): { purgedCount: number } {
    const days = this.getRetentionDays();
    if (days === 0) return { purgedCount: 0 }; // 0 means keep indefinitely if configured

    const cutoffMs = Date.now() - days * 24 * 60 * 60 * 1000;
    let purgedCount = 0;

    // Purge expired crisis transcripts / logs stored in localStorage
    const keysToCheck = ['aegis_crisis_transcripts', 'aegis_check_in_history'];
    for (const key of keysToCheck) {
      try {
        const stored = localStorage.getItem(key);
        if (stored) {
          const items = JSON.parse(stored);
          if (Array.isArray(items)) {
            const filtered = items.filter((item: { timestamp?: string; createdAt?: string }) => {
              const itemTime = new Date(item.timestamp || item.createdAt || 0).getTime();
              return itemTime >= cutoffMs;
            });
            purgedCount += items.length - filtered.length;
            localStorage.setItem(key, JSON.stringify(filtered));
          }
        }
      } catch (e) {
        logger.error(`Error purging key ${key}`, { error: String(e) });
      }
    }

    if (purgedCount > 0) {
      AuditLogStore.addEntry(
        'system_purge',
        'Auto-expiration Purge Executed',
        `Purged ${purgedCount} expired PHI records older than ${days} days`,
        'crisis_transcript'
      );
    }

    return { purgedCount };
  }

  public static purgeAllData(): void {
    const keysToPurge = [
      'aegis_crisis_transcripts',
      'aegis_check_in_history',
      'aegis_relapse_plan',
      'aegis_craving_logs',
      'aegis_caregiver_notes',
      'aegis_consent_settings',
      'aegis_consent_audit_ledger',
      'aegis_phi_audit_logs',
    ];

    for (const key of keysToPurge) {
      localStorage.removeItem(key);
    }

    logger.info('ALL USER PHI AND DATA PURGED IN ONE ACTION');
  }
}
