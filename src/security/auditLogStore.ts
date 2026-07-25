import { PHIAuditEntry } from '../types';
import { logger, PHIRedactor } from './logger';

const AUDIT_LOG_KEY = 'aegis_phi_audit_logs';

export class AuditLogStore {
  public static getLogs(): PHIAuditEntry[] {
    try {
      const stored = localStorage.getItem(AUDIT_LOG_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      logger.warn('Failed to parse PHI audit logs');
    }
    // Return default seed logs for audit demonstration
    return [
      {
        id: 'log_seed_1',
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
        actor: 'patient',
        action: 'Created Encrypted Relapse Prevention Plan',
        details: 'Stored encrypted plan in local zero-knowledge vault',
        sanitized: true,
        dataCategory: 'safety_plan',
      },
      {
        id: 'log_seed_2',
        timestamp: new Date(Date.now() - 3600000 * 12).toISOString(),
        actor: 'ai_guardrail',
        action: 'Verified Crisis Output Safety',
        details: 'Scanned AI grounding script through strict deny-list content filter',
        sanitized: true,
        dataCategory: 'crisis_transcript',
      },
      {
        id: 'log_seed_3',
        timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
        actor: 'caregiver',
        action: 'Checked Safety Status',
        details: 'Viewed patient safe check-in status (Consent Active)',
        sanitized: true,
        dataCategory: 'check_in',
      },
    ];
  }

  public static addEntry(
    actor: PHIAuditEntry['actor'],
    action: string,
    details: string,
    dataCategory: PHIAuditEntry['dataCategory']
  ): PHIAuditEntry {
    const logs = this.getLogs();
    const cleanDetails = PHIRedactor.sanitizeText(details);
    const cleanAction = PHIRedactor.sanitizeText(action);

    const newEntry: PHIAuditEntry = {
      id: `audit_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      actor,
      action: cleanAction,
      details: cleanDetails,
      sanitized: true,
      dataCategory,
    };

    logs.unshift(newEntry);
    localStorage.setItem(AUDIT_LOG_KEY, JSON.stringify(logs.slice(0, 100))); // Keep top 100 entries
    logger.audit(`PHI Access: ${actor} - ${cleanAction}`, dataCategory);
    return newEntry;
  }

  public static clearLogs(): void {
    localStorage.removeItem(AUDIT_LOG_KEY);
    logger.info('PHI Audit logs cleared by user action');
  }
}
