import { useCallback, useEffect, useRef, useState } from 'react';
import { useTypingEngine } from '../hooks/useTypingEngine';
import { useSound } from '../hooks/useSound';
import { TypingArea } from '../components/TypingArea';
import { Keyboard } from '../components/Keyboard';
import { ProgressBar } from '../components/ProgressBar';
import { ResultsSummary } from '../components/ResultsSummary';
import type { Level, Exercise } from '../data/levels';

interface ExerciseScreenProps {
  level: Level;
  exercise: Exercise;
  exerciseIndex: number;
  showFingerHints: boolean;
  soundEnabled: boolean;
  onComplete: (accuracy: number, wpm: number, maxStreak: number) => string[];
  onNext: () => void;
  onRetry: () => void;
  onBackToLevels: () => void;
  hasNextExercise: boolean;
}

export function ExerciseScreen({
  level,
  exercise,
  exerciseIndex,
  showFingerHints,
  soundEnabled,
  onComplete,
  onNext,
  onRetry,
  onBackToLevels,
  hasNextExercise,
}: ExerciseScreenProps) {
  const { state, handleKeyPress } = useTypingEngine(exercise.prompt);
  const { playCorrect, playIncorrect, playComplete } = useSound(soundEnabled);
  const [newBadges, setNewBadges] = useState<string[]>([]);
  const [lastKeyCorrect, setLastKeyCorrect] = useState<boolean | null>(null);
  const completedRef = useRef(false);
  const startTimeRef = useRef<number | null>(null);

  // Track practice time
  useEffect(() => {
    if (state.startTime && !startTimeRef.current) {
      startTimeRef.current = Date.now();
    }
  }, [state.startTime]);

  // Handle completion
  useEffect(() => {
    if (state.isComplete && !completedRef.current) {
      completedRef.current = true;
      playComplete();
      const badges = onComplete(state.accuracy, state.wpm, state.maxStreak);
      setNewBadges(badges);
    }
  }, [state.isComplete, state.accuracy, state.wpm, state.maxStreak, onComplete, playComplete]);

  // Reset completed ref when exercise changes
  useEffect(() => {
    completedRef.current = false;
    setNewBadges([]);
    setLastKeyCorrect(null);
  }, [exercise.id]);

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (state.isComplete) return;

      // Allow only printable characters and space
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        const expectedChar = state.prompt[state.currentIndex];
        const isCorrect = e.key === expectedChar;
        setLastKeyCorrect(isCorrect);

        if (isCorrect) {
          playCorrect();
        } else {
          playIncorrect();
        }

        handleKeyPress(e.key);

        // Clear the last key indication after a short time
        setTimeout(() => setLastKeyCorrect(null), 150);
      }
    },
    [state.isComplete, state.prompt, state.currentIndex, handleKeyPress, playCorrect, playIncorrect]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  if (state.isComplete) {
    return (
      <div className="screen exercise-screen">
        <ResultsSummary
          state={state}
          newBadges={newBadges}
          onRetry={onRetry}
          onNext={onNext}
          onBackToLevels={onBackToLevels}
          hasNextExercise={hasNextExercise}
        />
      </div>
    );
  }

  const targetChar = state.prompt[state.currentIndex] ?? null;

  return (
    <div className="screen exercise-screen">
      <div className="exercise-header">
        <button className="btn btn-small btn-secondary" onClick={onBackToLevels}>
          &larr; Back
        </button>
        <h2>
          Level {level.id}: {level.name}
        </h2>
        <span className="exercise-number">
          Exercise {exerciseIndex + 1} / {level.exercises.length}
        </span>
      </div>

      <ProgressBar
        current={state.currentIndex}
        total={state.prompt.length}
        accuracy={state.accuracy}
      />

      <TypingArea state={state} />

      <Keyboard
        targetKey={targetChar}
        lastKeyCorrect={lastKeyCorrect}
        showFingerHints={showFingerHints}
      />
    </div>
  );
}
