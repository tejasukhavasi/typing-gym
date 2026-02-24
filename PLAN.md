# Typing Gym — MVP Plan

**Target:** Ages 8-10 | **Stack:** React + Vite | **Storage:** localStorage | **Deploy:** Vercel | **Focus:** Virtual keyboard + progression

## MVP Scope

### Core Typing Experience

- Text prompt displayed at the top, user types below
- Per-character coloring: gray (upcoming), green (correct), red (wrong)
- Virtual QWERTY keyboard that highlights the next target key and correct finger
- Accuracy % and current streak shown during play

### Progression System

- **12 levels** following touch-typing curriculum:
  1. `f j`
  2. `d k`
  3. `s l`
  4. `a ;`
  5. Home row words
  6. `g h`
  7. `r u`
  8. `e i`
  9. `w o`
  10. `q p`
  11. Top row words
  12. Mixed
- Each level has ~10 exercises; advance when accuracy >= 90% on 3 consecutive exercises
- Per-key mastery tracking (% correct over last 50 presses)
- **Badges:** "Home Row Master", "Speed Starter (15 WPM)", "Perfect 10 (10 in a row)", etc.

### UI/UX

- Colorful, kid-friendly but not babyish — fits 8-10 year olds
- Animated feedback on correct completion (stars, subtle confetti)
- Simple home screen -> level select -> exercise -> results summary
- Sound effects for keypress (correct/wrong), level complete

## App Structure

```
src/
  components/
    Keyboard.tsx          # SVG/CSS virtual keyboard with finger coloring
    TypingArea.tsx         # prompt display + typed text with char-by-char feedback
    ProgressBar.tsx        # exercise progress / accuracy meter
    LevelSelect.tsx        # grid of levels with lock/unlock/star states
    Badge.tsx              # achievement display
    ResultsSummary.tsx     # post-exercise stats screen
  hooks/
    useTypingEngine.ts     # core typing logic: track input, accuracy, WPM, errors
    useProgress.ts         # level/badge state, reads/writes localStorage
    useSound.ts            # sound effect triggers
  data/
    levels.ts              # level definitions: which keys, word lists per level
    badges.ts              # badge definitions and unlock conditions
  utils/
    storage.ts             # localStorage read/write helpers
    keyboard.ts            # key-to-finger mapping, key position data
  App.tsx                  # routing between screens
  main.tsx
```

## Data Model (localStorage)

```ts
type PersistedState = {
  currentLevel: number
  exercises: Record<string, {          // keyed by levelId-exerciseId
    bestAccuracy: number
    bestWpm: number
    completedAt: string | null
  }>
  keyStats: Record<string, {           // keyed by character
    correct: number
    incorrect: number
  }>
  badges: string[]                     // earned badge IDs
  totalPracticeTime: number            // seconds
  settings: {
    soundEnabled: boolean
    showFingerHints: boolean
  }
}
```

## Screens / Flow

```
[Home] -> [Level Select] -> [Exercise] -> [Results] -> back to [Level Select]
                              ^                          |
                              +---- "Try Again" ---------+
```

1. **Home** — logo, "Start Practicing" button, badges showcase
2. **Level Select** — 12 level cards in a grid, locked/unlocked/completed states, stars for high accuracy
3. **Exercise** — the main typing screen with prompt, input, virtual keyboard
4. **Results** — accuracy, WPM, errors breakdown, new badges earned, "Next" / "Retry"
