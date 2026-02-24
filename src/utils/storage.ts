const STORAGE_KEY = 'typing-gym-state';

export interface ExerciseResult {
  bestAccuracy: number;
  bestWpm: number;
  completedAt: string | null;
}

export interface KeyStat {
  correct: number;
  incorrect: number;
}

export interface PersistedState {
  currentLevel: number;
  exercises: Record<string, ExerciseResult>;
  keyStats: Record<string, KeyStat>;
  badges: string[];
  totalPracticeTime: number;
  settings: {
    soundEnabled: boolean;
    showFingerHints: boolean;
  };
}

const DEFAULT_STATE: PersistedState = {
  currentLevel: 1,
  exercises: {},
  keyStats: {},
  badges: [],
  totalPracticeTime: 0,
  settings: {
    soundEnabled: true,
    showFingerHints: true,
  },
};

export function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(state: PersistedState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState(): void {
  localStorage.removeItem(STORAGE_KEY);
}
