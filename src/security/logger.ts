/**
 * PHI-Redacting Logger
 * Enforces automated redaction of sensitive Personal Health Information (PHI)
 * and Personally Identifiable Information (PII) before printing or storing logs.
 */

const PHI_PATTERNS = {
  ssn: /\b\d{3}-\d{2}-\d{4}\b/g,
  phone: /\b(?:\+?1[-. ]?)?\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})\b/g,
  email: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
  substances: /\b(methadone|suboxone|buprenorphine|fentanyl|heroin|oxycodone|oxycontin|vicodin|xanax|valium|adderall|cocaine|methamphetamine|alcohol|cannabis)\b/gi,
  coordinates: /[-+]?\d{1,3}\.\d+,\s*[-+]?\d{1,3}\.\d+/g,
};

export class PHIRedactor {
  public static sanitizeText(text: string): string {
    if (!text) return text;
    let sanitized = text;

    sanitized = sanitized.replace(PHI_PATTERNS.ssn, '[REDACTED_SSN]');
    sanitized = sanitized.replace(PHI_PATTERNS.phone, '[REDACTED_PHONE]');
    sanitized = sanitized.replace(PHI_PATTERNS.email, '[REDACTED_EMAIL]');
    sanitized = sanitized.replace(PHI_PATTERNS.substances, '[SUBSTANCE_REDACTED]');
    sanitized = sanitized.replace(PHI_PATTERNS.coordinates, '[REDACTED_GPS]');

    return sanitized;
  }

  public static sanitizeObject<T>(obj: T): T {
    if (typeof obj === 'string') {
      return this.sanitizeText(obj) as unknown as T;
    }
    if (obj !== null && typeof obj === 'object') {
      const copy: Record<string, unknown> = {};
      for (const [key, val] of Object.entries(obj)) {
        // Redact key names that indicate PHI
        if (['ssn', 'patientName', 'address', 'dob', 'diagnosis', 'drugName', 'dosage'].includes(key.toLowerCase())) {
          copy[key] = '[REDACTED_FIELD]';
        } else if (typeof val === 'string') {
          copy[key] = this.sanitizeText(val);
        } else if (typeof val === 'object' && val !== null) {
          copy[key] = this.sanitizeObject(val);
        } else {
          copy[key] = val;
        }
      }
      return copy as unknown as T;
    }
    return obj;
  }
}

export const logger = {
  info: (msg: string, meta?: Record<string, unknown>) => {
    const cleanMsg = PHIRedactor.sanitizeText(msg);
    const cleanMeta = meta ? PHIRedactor.sanitizeObject(meta) : {};
    console.log(`[INFO] [${new Date().toISOString()}] ${cleanMsg}`, cleanMeta);
  },

  warn: (msg: string, meta?: Record<string, unknown>) => {
    const cleanMsg = PHIRedactor.sanitizeText(msg);
    const cleanMeta = meta ? PHIRedactor.sanitizeObject(meta) : {};
    console.warn(`[WARN] [${new Date().toISOString()}] ${cleanMsg}`, cleanMeta);
  },

  error: (msg: string, meta?: Record<string, unknown>) => {
    const cleanMsg = PHIRedactor.sanitizeText(msg);
    const cleanMeta = meta ? PHIRedactor.sanitizeObject(meta) : {};
    console.error(`[ERROR] [${new Date().toISOString()}] ${cleanMsg}`, cleanMeta);
  },

  audit: (action: string, category: string) => {
    console.log(`[AUDIT_LOG] [${new Date().toISOString()}] Action: ${action} | Category: ${category}`);
  }
};
