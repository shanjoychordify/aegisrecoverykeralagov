import { useState, useEffect, useCallback } from 'react';

export const useTimer = (initialSeconds: number, onComplete?: () => void) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    } else if (seconds === 0 && isRunning) {
      setIsRunning(false);
      if (onComplete) onComplete();
    }
    return () => clearInterval(interval);
  }, [isRunning, seconds, onComplete]);

  const toggleTimer = useCallback(() => setIsRunning((prev) => !prev), []);
  const resetTimer = useCallback(() => {
    setIsRunning(false);
    setSeconds(initialSeconds);
  }, [initialSeconds]);

  return { seconds, isRunning, toggleTimer, resetTimer };
};
