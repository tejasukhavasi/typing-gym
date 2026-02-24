import { useCallback, useState } from 'react';
import { loadState, saveState, type PersistedState } from '../utils/storage';
import { checkNewBadges, type SessionStats } from '../data/badges';

export function useProgress() {
  const [state, setState] = useState<PersistedState>(() => loadState());

  const persist = useCallback((newState: PersistedState) => {
    setState(newState);
    saveState(newState);
  }, []);

  const recordExercise = useCallback(
    (
      exerciseId: string,
      accuracy: number,
      wpm: number,
      sessionStats: SessionStats
    ) => {
      const current = loadState();
      const existing = current.exercises[exerciseId];

      const updated: PersistedState = {
        ...current,
        exercises: {
          ...current.exercises,
          [exerciseId]: {
            bestAccuracy: Math.max(existing?.bestAccuracy ?? 0, accuracy),
            bestWpm: Math.max(existing?.bestWpm ?? 0, wpm),
            completedAt: new Date().toISOString(),
          },
        },
      };

      // Check for new badges
      const newBadges = checkNewBadges(updated, sessionStats);
      if (newBadges.length > 0) {
        updated.badges = [...updated.badges, ...newBadges];
      }

      persist(updated);
      return newBadges;
    },
    [persist]
  );

  const updateKeyStats = useCallback(
    (key: string, correct: boolean) => {
      const current = loadState();
      const existing = current.keyStats[key] ?? { correct: 0, incorrect: 0 };

      const updated: PersistedState = {
        ...current,
        keyStats: {
          ...current.keyStats,
          [key]: {
            correct: existing.correct + (correct ? 1 : 0),
            incorrect: existing.incorrect + (correct ? 0 : 1),
          },
        },
      };

      persist(updated);
    },
    [persist]
  );

  const addPracticeTime = useCallback(
    (seconds: number) => {
      const current = loadState();
      const updated: PersistedState = {
        ...current,
        totalPracticeTime: current.totalPracticeTime + seconds,
      };

      // Check time-based badges
      const newBadges = checkNewBadges(updated);
      if (newBadges.length > 0) {
        updated.badges = [...updated.badges, ...newBadges];
      }

      persist(updated);
    },
    [persist]
  );

  const isLevelUnlocked = useCallback(
    (levelId: number): boolean => {
      if (levelId === 1 || levelId === 11) return true;
      // A level is unlocked if the previous level has at least one completed exercise
      const prevLevel = levelId - 1;
      return Object.entries(state.exercises).some(
        ([key, e]) => key.startsWith(`${prevLevel}-`) && e.completedAt !== null
      );
    },
    [state.exercises]
  );

  const getLevelStars = useCallback(
    (levelId: number): number => {
      const levelExercises = Object.entries(state.exercises).filter(
        ([key, e]) => key.startsWith(`${levelId}-`) && e.completedAt !== null
      );
      if (levelExercises.length === 0) return 0;
      const avgAccuracy =
        levelExercises.reduce((sum, [, e]) => sum + e.bestAccuracy, 0) /
        levelExercises.length;
      if (avgAccuracy >= 98) return 3;
      if (avgAccuracy >= 90) return 2;
      return 1;
    },
    [state.exercises]
  );

  return {
    state,
    recordExercise,
    updateKeyStats,
    addPracticeTime,
    isLevelUnlocked,
    getLevelStars,
  };
}
