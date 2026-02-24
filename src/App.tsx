import { useCallback, useState } from 'react';
import { HomeScreen } from './screens/HomeScreen';
import { LevelSelect } from './components/LevelSelect';
import { ExerciseScreen } from './screens/ExerciseScreen';
import { useProgress } from './hooks/useProgress';
import { getLevel, type Level } from './data/levels';
import './App.css';

type Screen =
  | { type: 'home' }
  | { type: 'levels' }
  | { type: 'exercise'; level: Level; exerciseIndex: number };

function App() {
  const [screen, setScreen] = useState<Screen>({ type: 'home' });
  const [retryCount, setRetryCount] = useState(0);
  const { state, recordExercise, isLevelUnlocked, getLevelStars } = useProgress();

  const goHome = useCallback(() => setScreen({ type: 'home' }), []);
  const goLevels = useCallback(() => setScreen({ type: 'levels' }), []);

  const startExercise = useCallback(
    (levelId: number, exerciseIndex = 0) => {
      const level = getLevel(levelId);
      if (!level) return;
      setScreen({ type: 'exercise', level, exerciseIndex });
    },
    []
  );

  const handleComplete = useCallback(
    (exerciseId: string, accuracy: number, wpm: number, maxStreak: number) => {
      const badges = recordExercise(exerciseId, accuracy, wpm, {
        accuracy,
        wpm,
        streak: maxStreak,
        charsTyped: 0,
      });
      return badges;
    },
    [recordExercise]
  );

  return (
    <div className="app">
      <header className="app-header" onClick={goHome}>
        <span className="logo">
          <span className="title-typing">Typing</span>{' '}
          <span className="title-gym">Gym</span>
        </span>
      </header>

      <main className="app-main">
        {screen.type === 'home' && (
          <HomeScreen earnedBadges={state.badges} onStart={goLevels} />
        )}

        {screen.type === 'levels' && (
          <div className="screen">
            <LevelSelect
              isLevelUnlocked={isLevelUnlocked}
              getLevelStars={getLevelStars}
              onSelectLevel={(levelId) => startExercise(levelId, 0)}
            />
          </div>
        )}

        {screen.type === 'exercise' && (
          <ExerciseScreen
            key={`${screen.level.id}-${screen.exerciseIndex}-${retryCount}`}
            level={screen.level}
            exercise={screen.level.exercises[screen.exerciseIndex]}
            exerciseIndex={screen.exerciseIndex}
            showFingerHints={state.settings.showFingerHints}
            soundEnabled={state.settings.soundEnabled}
            onComplete={(accuracy, wpm, maxStreak) =>
              handleComplete(
                screen.level.exercises[screen.exerciseIndex].id,
                accuracy,
                wpm,
                maxStreak
              )
            }
            onNext={() => {
              const nextIndex = screen.exerciseIndex + 1;
              if (nextIndex < screen.level.exercises.length) {
                startExercise(screen.level.id, nextIndex);
              } else {
                goLevels();
              }
            }}
            onRetry={() => setRetryCount((c) => c + 1)}
            onBackToLevels={goLevels}
            hasNextExercise={screen.exerciseIndex + 1 < screen.level.exercises.length}
          />
        )}
      </main>
    </div>
  );
}

export default App;
