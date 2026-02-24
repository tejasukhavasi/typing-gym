import { useCallback, useRef } from 'react';

function createBeep(frequency: number, duration: number, volume: number): () => void {
  return () => {
    try {
      const ctx = new AudioContext();
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';
      gain.gain.value = volume;
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + duration);
    } catch {
      // Audio not available
    }
  };
}

export function useSound(enabled: boolean) {
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  const playCorrect = useCallback(() => {
    if (!enabledRef.current) return;
    createBeep(800, 0.08, 0.15)();
  }, []);

  const playIncorrect = useCallback(() => {
    if (!enabledRef.current) return;
    createBeep(200, 0.15, 0.2)();
  }, []);

  const playComplete = useCallback(() => {
    if (!enabledRef.current) return;
    // Play a little ascending melody
    setTimeout(() => createBeep(523, 0.15, 0.15)(), 0);
    setTimeout(() => createBeep(659, 0.15, 0.15)(), 150);
    setTimeout(() => createBeep(784, 0.3, 0.15)(), 300);
  }, []);

  return { playCorrect, playIncorrect, playComplete };
}
