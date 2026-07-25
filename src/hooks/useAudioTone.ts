import { useState, useRef, useCallback } from 'react';

export const useAudioTone = (frequency: number = 174, volume: number = 0.05) => {
  const [isAudioActive, setIsAudioActive] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const toggleAudioTone = useCallback(() => {
    if (isAudioActive) {
      if (oscRef.current) {
        oscRef.current.stop();
        oscRef.current.disconnect();
      }
      setIsAudioActive(false);
    } else {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
        oscRef.current = audioCtxRef.current.createOscillator();
        gainRef.current = audioCtxRef.current.createGain();
        
        oscRef.current.type = 'sine';
        oscRef.current.frequency.setValueAtTime(frequency, audioCtxRef.current.currentTime);
        gainRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
        
        oscRef.current.connect(gainRef.current);
        gainRef.current.connect(audioCtxRef.current.destination);
        oscRef.current.start();
        
        setIsAudioActive(true);
      } catch (e) {
        console.error('Audio Context init failed:', e);
      }
    }
  }, [isAudioActive, frequency, volume]);

  return { isAudioActive, toggleAudioTone };
};
