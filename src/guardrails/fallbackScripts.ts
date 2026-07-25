/**
 * Clinician-Reviewed Grounding Scripts.
 * Fallback when network is offline, Gemini API is unreachable, or when safety filter triggers.
 * All scripts are zero-typing tap friendly and evidence-based (DBT / CBT recovery protocols).
 */

export interface FallbackScript {
  id: string;
  triggerType: 'craving' | 'panic' | 'environment' | 'overdose' | 'caregiver';
  title: string;
  steps: string[];
  groundingMantra: string;
  actionPrompt: string;
}

export const CLINICIAN_FALLBACK_SCRIPTS: Record<string, FallbackScript> = {
  craving: {
    id: 'fb_craving',
    triggerType: 'craving',
    title: 'Surge Wave Craving Grounding (DBT Urge Surfing)',
    steps: [
      '1. Acknowledge the craving as a physical sensation (a wave that rises, peaks, and naturally falls). Cravings usually peak within 10–15 minutes.',
      '2. Plant both feet firmly on the floor. Press your big toes into the ground.',
      '3. Inhale deeply through your nose for 4 seconds, feeling your belly expand.',
      '4. Hold for 4 seconds, keeping your jaw relaxed.',
      '5. Exhale slowly through your mouth for 6 seconds, dropping your shoulders.',
      '6. Drink a glass of cold water or place a cold ice pack on your wrists or forehead to activate the mammalian dive reflex.',
    ],
    groundingMantra: 'This feeling is uncomfortable, but it is not dangerous. I can feel this urge without acting on it.',
    actionPrompt: 'Tap below to launch 15-Minute Craving Timer or call SAMHSA Helpline (1-800-662-4357).',
  },

  panic: {
    id: 'fb_panic',
    triggerType: 'panic',
    title: '5-4-3-2-1 Sensory Grounding Decontamination',
    steps: [
      '1. Look around and name 5 distinct objects you can see right now.',
      '2. Touch 4 different textures near you (e.g., denim jeans, wooden table, cool phone glass).',
      '3. Listen closely and identify 3 distinct sounds in your surroundings.',
      '4. Identify 2 scents or take two deliberate deep breaths.',
      '5. Taste 1 thing (e.g., mint, water, or notice the taste in your mouth).',
    ],
    groundingMantra: 'I am safe in this physical space right now. My heart rate will slow down.',
    actionPrompt: 'Tap to connect with Crisis Text Line (Text HOME to 741741) or press 988.',
  },

  environment: {
    id: 'fb_environment',
    triggerType: 'environment',
    title: 'High-Risk Environment Exit Protocol',
    steps: [
      '1. Give yourself immediate permission to leave. You do not owe anyone an elaborate explanation.',
      '2. Simple exit line: "I am feeling unwell and need to head out now."',
      '3. Walk immediately to your vehicle, public transit, or a quiet neutral space.',
      '4. Call your designated support person, sponsor, or helpline immediately upon stepping outside.',
    ],
    groundingMantra: 'My recovery and peace of mind come first. Leaving is a sign of strength.',
    actionPrompt: 'Tap to send pre-formatted emergency ping to your designated Caregiver.',
  },

  overdose: {
    id: 'fb_overdose',
    triggerType: 'overdose',
    title: 'Acute Emergency & Naloxone (Narcan) Protocol',
    steps: [
      '1. CALL 911 IMMEDIATELY. State clearly: "Someone is unresponsive / having a breathing emergency at [Your Address]."',
      '2. If Opioid Overdose is suspected: Administer NALOXONE (Narcan) immediately into one nostril.',
      '3. If person does not wake up after 2–3 minutes, administer a 2nd dose in the other nostril.',
      '4. Perform Rescue Breathing / CPR if trained. Turn person onto their side in the Recovery Position to keep airway clear.',
    ],
    groundingMantra: 'Act immediately. 911 Good Samaritan laws protect those seeking medical help for an overdose.',
    actionPrompt: 'CALL 911 or Tap to Dial 988 Suicide & Crisis Lifeline instantly.',
  },

  caregiver: {
    id: 'fb_caregiver',
    triggerType: 'caregiver',
    title: 'Caregiver Emergency Alert Dispatch',
    steps: [
      '1. A pre-formatted, non-stigmatizing crisis message has been generated.',
      '2. Your designated caregiver will receive an immediate safety ping.',
      '3. Optional: Include your current GPS coordinates if location consent is enabled.',
    ],
    groundingMantra: 'Reaching out for help is an act of courage.',
    actionPrompt: 'Tap "Confirm Alert Dispatch" to copy & send SMS notification.',
  },
};
