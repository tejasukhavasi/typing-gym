import { LEVELS } from '../data/levels';

interface LevelSelectProps {
  isLevelUnlocked: (id: number) => boolean;
  getLevelStars: (id: number) => number;
  onSelectLevel: (levelId: number) => void;
}

export function LevelSelect({ isLevelUnlocked, getLevelStars, onSelectLevel }: LevelSelectProps) {
  return (
    <div className="level-select">
      <h2 className="level-select-title">Choose a Level</h2>
      <div className="level-grid">
        {LEVELS.map((level) => {
          const unlocked = isLevelUnlocked(level.id);
          const stars = getLevelStars(level.id);

          return (
            <button
              key={level.id}
              className={`level-card ${unlocked ? 'level-unlocked' : 'level-locked'}`}
              onClick={() => unlocked && onSelectLevel(level.id)}
              disabled={!unlocked}
            >
              <div className="level-number">{level.id}</div>
              <div className="level-name">{level.name}</div>
              <div className="level-desc">{level.description}</div>
              {unlocked && (
                <div className="level-stars">
                  {[1, 2, 3].map((s) => (
                    <span key={s} className={s <= stars ? 'star star-filled' : 'star star-empty'}>
                      {s <= stars ? '\u2605' : '\u2606'}
                    </span>
                  ))}
                </div>
              )}
              {!unlocked && <div className="level-lock">{'\uD83D\uDD12'}</div>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
