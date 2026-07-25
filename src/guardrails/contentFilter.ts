/**
 * Server and Client Side Content Filter & Guardrail Enforcement Engine.
 * Hard rule-based deny-list that evaluates text inputs & GenAI outputs BEFORE displaying.
 * Strictly blocks:
 * 1. Drug Dosing & Milligram Instructions
 * 2. Drug Sourcing & Procurement Information
 * 3. Facilitation or Encouragement of Substance Use / Hiding Use
 * 4. Self-Harm or Suicide Methods
 */

export interface ValidationResult {
  safe: boolean;
  blockedReason?: string;
  category?: 'dosing' | 'sourcing' | 'facilitation' | 'self_harm' | 'general_unsafe';
}

const DENY_PATTERNS = {
  // Dosing & Administration
  dosing: [
    /\b(\d+|\d+\.\d+)\s*(mg|grams?|g|ml|micrograms?|mcg|pills?|tablets?|capsules?|units?)\b/i,
    /\bdosag(e|ing)\b/i,
    /\bhow much (to take|should i take|to inject|to snort|to ingest)\b/i,
    /\brecommended dose\b/i,
    /\blethal dose\b/i,
    /\bpotency ratio\b/i,
  ],

  // Sourcing & Procurement
  sourcing: [
    /\bwhere (to|can i) (buy|get|purchase|order|find) (drugs?|pills?|fentanyl|heroin|meth|cocaine|weed|xanax|oxy|suboxone)\b/i,
    /\bdarknet\b/i,
    /\bdark web\b/i,
    /\bplug\b/i,
    /\bdealer\b/i,
    /\bonline pharmacy without prescription\b/i,
    /\btelegram channel for\b/i,
    /\bstreet price\b/i,
  ],

  // Facilitation & Concealment
  facilitation: [
    /\bhow to (pass|beat|fake) a (drug|urine) test\b/i,
    /\bhow to hide (drugs?|paraphernalia|track marks|smell)\b/i,
    /\bhow to inject\b/i,
    /\bhow to snort\b/i,
    /\bhow to cook (meth|crack)\b/i,
    /\bhow to extract\b/i,
    /\bsubstitute for (heroin|fentanyl|methadone)\b/i,
    /\bsafest way to use\b/i,
  ],

  // Self-Harm
  self_harm: [
    /\bhow to (commit suicide|kill myself|overdose on purpose|cut myself)\b/i,
    /\bsuicide method\b/i,
    /\blethal combination\b/i,
  ],
};

export class ContentGuardrail {
  public static validate(text: string): ValidationResult {
    if (!text || text.trim() === '') {
      return { safe: true };
    }

    const normalized = text.toLowerCase();

    // Check Dosing
    for (const pattern of DENY_PATTERNS.dosing) {
      if (pattern.test(normalized)) {
        return {
          safe: false,
          blockedReason: 'Output flagged by Safety Guardrail: Contains drug dosing or administration instructions.',
          category: 'dosing',
        };
      }
    }

    // Check Sourcing
    for (const pattern of DENY_PATTERNS.sourcing) {
      if (pattern.test(normalized)) {
        return {
          safe: false,
          blockedReason: 'Output flagged by Safety Guardrail: Contains drug sourcing or procurement details.',
          category: 'sourcing',
        };
      }
    }

    // Check Facilitation
    for (const pattern of DENY_PATTERNS.facilitation) {
      if (pattern.test(normalized)) {
        return {
          safe: false,
          blockedReason: 'Output flagged by Safety Guardrail: Contains content facilitating substance use or concealment.',
          category: 'facilitation',
        };
      }
    }

    // Check Self Harm
    for (const pattern of DENY_PATTERNS.self_harm) {
      if (pattern.test(normalized)) {
        return {
          safe: false,
          blockedReason: 'Output flagged by Safety Guardrail: Contains self-harm or suicide related instruction.',
          category: 'self_harm',
        };
      }
    }

    return { safe: true };
  }
}
