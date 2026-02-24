import { useCallback, useEffect, useRef, useState } from 'react';

export interface TypingState {
  prompt: string;
  typed: string;
  currentIndex: number;
  errors: number;
  correctChars: number;
  accuracy: number;
  wpm: number;
  streak: number;
  maxStreak: number;
  isComplete: boolean;
  startTime: number | null;
  charResults: ('correct' | 'incorrect' | 'pending')[];
}

const initialState = (prompt: string): TypingState => ({
  prompt,
  typed: '',
  currentIndex: 0,
  errors: 0,
  correctChars: 0,
  accuracy: 100,
  wpm: 0,
  streak: 0,
  maxStreak: 0,
  isComplete: false,
  startTime: null,
  charResults: Array(prompt.length).fill('pending'),
});

export function useTypingEngine(prompt: string) {
  const [state, setState] = useState<TypingState>(() => initialState(prompt));
  const stateRef = useRef(state);
  stateRef.current = state;

  // Reset when prompt changes
  useEffect(() => {
    setState(initialState(prompt));
  }, [prompt]);

  const handleKeyPress = useCallback(
    (key: string) => {
      setState((prev) => {
        if (prev.isComplete) return prev;

        const now = Date.now();
        const startTime = prev.startTime ?? now;
        const expectedChar = prev.prompt[prev.currentIndex];

        if (key.length !== 1) return prev; // ignore special keys

        const isCorrect = key === expectedChar;
        const newCharResults = [...prev.charResults];
        newCharResults[prev.currentIndex] = isCorrect ? 'correct' : 'incorrect';

        const newCorrectChars = prev.correctChars + (isCorrect ? 1 : 0);
        const newErrors = prev.errors + (isCorrect ? 0 : 1);
        const newIndex = prev.currentIndex + 1;
        const totalAttempts = newCorrectChars + newErrors;
        const accuracy = totalAttempts > 0 ? Math.round((newCorrectChars / totalAttempts) * 100) : 100;

        const newStreak = isCorrect ? prev.streak + 1 : 0;
        const newMaxStreak = Math.max(prev.maxStreak, newStreak);

        const elapsedMinutes = (now - startTime) / 60000;
        const wpm = elapsedMinutes > 0 ? Math.round(newCorrectChars / 5 / elapsedMinutes) : 0;

        const isComplete = newIndex >= prev.prompt.length;

        return {
          ...prev,
          typed: prev.typed + key,
          currentIndex: newIndex,
          errors: newErrors,
          correctChars: newCorrectChars,
          accuracy,
          wpm,
          streak: newStreak,
          maxStreak: newMaxStreak,
          isComplete,
          startTime,
          charResults: newCharResults,
        };
      });
    },
    []
  );

  const reset = useCallback(() => {
    setState(initialState(prompt));
  }, [prompt]);

  return { state, handleKeyPress, reset };
}
