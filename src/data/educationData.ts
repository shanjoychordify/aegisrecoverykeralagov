export interface EducationalTopic {
  id: string;
  title: string;
  category: 'neurobiology' | 'harm_reduction' | 'coping_skills' | 'stigma_and_peer';
  summary: string;
  keyTakeaways: string[];
  clinicianVerified: boolean;
  content: string;
}

export const EDUCATIONAL_MODULES: EducationalTopic[] = [
  {
    id: 'edu_dopamine_reset',
    title: 'The Neurobiology of Recovery & Dopamine Reset',
    category: 'neurobiology',
    summary: 'Understanding how substance use rewires brain reward pathways and how brain neuroplasticity heals over time.',
    clinicianVerified: true,
    keyTakeaways: [
      'Substance use surges dopamine up to 10x natural levels, causing the brain to downregulate dopamine receptors.',
      'Anhedonia (feeling flat or unmotivated) in early recovery is a normal physiological healing phase.',
      'Neuroplasticity allows reward pathways to rebuild: noticeable healing occurs between 90 to 180 days of abstinence.',
    ],
    content: `Substance Use Disorder (SUD) is a chronic, treatable brain condition. Repeated exposure to addictive substances alters the nucleus accumbens and prefrontal cortex. 

When you stop using, your brain experiences a temporary dopamine deficit. This is why ordinary activities may feel dull initially. Understanding that this is neurobiological healing—not a personal failing—helps build patience during early recovery. Consistent healthy habits (sleep, movement, social connection) accelerate receptor recovery.`,
  },

  {
    id: 'edu_naloxone_guide',
    title: 'Naloxone (Narcan) Life-Saving Guide',
    category: 'harm_reduction',
    summary: 'Essential knowledge on recognizing opioid overdose and administering nasal Naloxone to save lives.',
    clinicianVerified: true,
    keyTakeaways: [
      'Naloxone temporarily blocks opioid receptors, reversing an overdose within 2–3 minutes.',
      'Naloxone is completely safe: if administered to someone NOT having an opioid overdose, it causes no harm.',
      'Always call 911 immediately even after administering Naloxone, as its effects wear off in 30–90 minutes.',
    ],
    content: `Opioid overdose causes breathing to slow down or stop completely. Key signs include: unresponsiveness, pinpoint pupils, bluish/pale lips or fingernails, and gurgling/snoring sounds.

How to administer Nasal Narcan:
1. Peel back the package tab to remove the nasal spray device.
2. Hold the nozzle between your index and middle fingers, with your thumb on the plunger.
3. Tilt the person's head back slightly. Gently insert the tip of the nozzle into one nostril until your fingers touch their nose.
4. Press the plunger firmly to release the dose.
5. If the person does not wake up or breathe normally within 2 to 3 minutes, give a second dose in the opposite nostril.
6. Stay with the person until medical emergency personnel arrive.`,
  },

  {
    id: 'edu_urge_surfing',
    title: 'Mastering "Urge Surfing" (DBT Protocol)',
    category: 'coping_skills',
    summary: 'A proven Dialectical Behavior Therapy technique to ride out cravings without giving in.',
    clinicianVerified: true,
    keyTakeaways: [
      'Cravings are like ocean waves: they build up, reach a peak intensity, and subside naturally.',
      'Trying to fight or suppress a craving often intensifies it. Observing it objectively reduces its power.',
      'Most intense cravings peak within 10 to 15 minutes before dissipating.',
    ],
    content: `Urge Surfing invites you to experience a craving as an observer rather than a actor.

Steps to Urge Surf:
1. Notice where in your body you feel the craving (e.g., tight chest, clenched jaw, racing thoughts).
2. Refrain from judging the feeling as good or bad—it is simply a physical impulse.
3. Imagine yourself on a surfboard riding over the wave of the craving.
4. Focus on deep belly breathing as the wave peaks and gradually recedes.`,
  },

  {
    id: 'edu_stigma_reduction',
    title: 'Overcoming Stigma & Rebuilding Self-Compassion',
    category: 'stigma_and_peer',
    summary: 'Shifting from self-shame to empowered recovery, supported by peer networks.',
    clinicianVerified: true,
    keyTakeaways: [
      'Addiction is an illness, not a moral failure or lack of willpower.',
      'Self-compassion increases resilience and significantly lowers relapse risk compared to shame.',
      'Peer support groups (12-step, SMART Recovery, Refuge Recovery) reduce isolation.',
    ],
    content: `Internalized stigma and shame are among the biggest barriers to long-term recovery. Shame tells you "I am broken", while healthy accountability says "I made mistakes, but I am taking steps to heal."

Building a support network of peers who understand the recovery journey provides non-judgmental accountability and validates your experience.`,
  },
];
