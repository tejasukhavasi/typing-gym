import type { PersistedState } from '../utils/storage';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string; // emoji
  check: (state: PersistedState, sessionStats?: SessionStats) => boolean;
}

export interface SessionStats {
  accuracy: number;
  wpm: number;
  streak: number;
  charsTyped: number;
}

export const BADGES: Badge[] = [
  {
    id: 'first-exercise',
    name: 'First Steps',
    description: 'Complete your first exercise',
    icon: '\u{1F476}',
    check: (state) => Object.values(state.exercises).some((e) => e.completedAt !== null),
  },
  {
    id: 'home-row-master',
    name: 'Home Row Master',
    description: 'Complete all home row levels (1-5)',
    icon: '\u{1F3E0}',
    check: (state) => {
      for (let level = 1; level <= 5; level++) {
        const hasCompleted = Object.entries(state.exercises).some(
          ([key, e]) => key.startsWith(`${level}-`) && e.completedAt !== null
        );
        if (!hasCompleted) return false;
      }
      return true;
    },
  },
  {
    id: 'speed-starter',
    name: 'Speed Starter',
    description: 'Reach 15 WPM in any exercise',
    icon: '\u{1F680}',
    check: (_state, session) => (session?.wpm ?? 0) >= 15,
  },
  {
    id: 'speed-demon',
    name: 'Speed Demon',
    description: 'Reach 30 WPM in any exercise',
    icon: '\u26A1',
    check: (_state, session) => (session?.wpm ?? 0) >= 30,
  },
  {
    id: 'perfect-10',
    name: 'Perfect 10',
    description: 'Type 10 characters in a row without errors',
    icon: '\u{1F31F}',
    check: (_state, session) => (session?.streak ?? 0) >= 10,
  },
  {
    id: 'perfect-25',
    name: 'On Fire',
    description: 'Type 25 characters in a row without errors',
    icon: '\u{1F525}',
    check: (_state, session) => (session?.streak ?? 0) >= 25,
  },
  {
    id: 'perfect-50',
    name: 'Unstoppable',
    description: 'Type 50 characters in a row without errors',
    icon: '\u{1F4AB}',
    check: (_state, session) => (session?.streak ?? 0) >= 50,
  },
  {
    id: 'sharpshooter',
    name: 'Sharpshooter',
    description: 'Finish an exercise with 100% accuracy',
    icon: '\u{1F3AF}',
    check: (_state, session) => (session?.accuracy ?? 0) >= 100,
  },
  {
    id: 'all-levels',
    name: 'Typing Champion',
    description: 'Complete at least one exercise in every level',
    icon: '\u{1F3C6}',
    check: (state) => {
      for (let level = 1; level <= 12; level++) {
        const hasCompleted = Object.entries(state.exercises).some(
          ([key, e]) => key.startsWith(`${level}-`) && e.completedAt !== null
        );
        if (!hasCompleted) return false;
      }
      return true;
    },
  },
  {
    id: 'practice-10',
    name: 'Dedicated Learner',
    description: 'Practice for 10 minutes total',
    icon: '\u{1F4DA}',
    check: (state) => state.totalPracticeTime >= 600,
  },
];

export function checkNewBadges(
  state: PersistedState,
  sessionStats?: SessionStats
): string[] {
  const newBadges: string[] = [];
  for (const badge of BADGES) {
    if (!state.badges.includes(badge.id) && badge.check(state, sessionStats)) {
      newBadges.push(badge.id);
    }
  }
  return newBadges;
}

export function getBadge(id: string): Badge | undefined {
  return BADGES.find((b) => b.id === id);
}
