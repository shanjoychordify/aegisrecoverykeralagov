import { useState, useEffect, useCallback } from 'react';

type BreathingStage = 'Inhale' | 'Hold 1' | 'Exhale' | 'Hold 2';

export const useBoxBreathing = (durationPerStage: number = 4) => {
  const [breathingStage, setBreathingStage] = useState<BreathingStage>('Inhale');
  const [breathCount, setBreathCount] = useState(durationPerStage);
  const [isBreathingActive, setIsBreathingActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isBreathingActive) {
      interval = setInterval(() => {
        setBreathCount((prev) => {
          if (prev > 1) return prev - 1;
          setBreathingStage((current) => {
            if (current === 'Inhale') return 'Hold 1';
            if (current === 'Hold 1') return 'Exhale';
            if (current === 'Exhale') return 'Hold 2';
            return 'Inhale';
          });
          return durationPerStage;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isBreathingActive, durationPerStage]);

  const toggleBreathing = useCallback(() => setIsBreathingActive((prev) => !prev), []);

  return { breathingStage, breathCount, isBreathingActive, toggleBreathing };
};
