import type { TypingState } from '../hooks/useTypingEngine';
import { NewBadges } from './Badge';

interface ResultsSummaryProps {
  state: TypingState;
  newBadges: string[];
  onRetry: () => void;
  onNext: () => void;
  onBackToLevels: () => void;
  hasNextExercise: boolean;
}

export function ResultsSummary({
  state,
  newBadges,
  onRetry,
  onNext,
  onBackToLevels,
  hasNextExercise,
}: ResultsSummaryProps) {
  const passed = state.accuracy >= 90;

  return (
    <div className="results">
      <div className={`results-header ${passed ? 'results-pass' : 'results-fail'}`}>
        <h2>{passed ? 'Great Job!' : 'Keep Practicing!'}</h2>
        <p>{passed ? 'You passed this exercise!' : 'Try to get 90% accuracy to advance.'}</p>
      </div>

      <div className="results-stats">
        <div className="result-stat">
          <div className="result-stat-value">{state.accuracy}%</div>
          <div className="result-stat-label">Accuracy</div>
        </div>
        <div className="result-stat">
          <div className="result-stat-value">{state.wpm}</div>
          <div className="result-stat-label">WPM</div>
        </div>
        <div className="result-stat">
          <div className="result-stat-value">{state.maxStreak}</div>
          <div className="result-stat-label">Best Streak</div>
        </div>
        <div className="result-stat">
          <div className="result-stat-value">{state.errors}</div>
          <div className="result-stat-label">Errors</div>
        </div>
      </div>

      <NewBadges badgeIds={newBadges} />

      <div className="results-actions">
        <button className="btn btn-secondary" onClick={onRetry}>
          Try Again
        </button>
        {hasNextExercise && passed && (
          <button className="btn btn-primary" onClick={onNext}>
            Next Exercise
          </button>
        )}
        <button className="btn btn-secondary" onClick={onBackToLevels}>
          Back to Levels
        </button>
      </div>
    </div>
  );
}
