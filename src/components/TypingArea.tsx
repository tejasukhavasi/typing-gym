import type { TypingState } from '../hooks/useTypingEngine';

interface TypingAreaProps {
  state: TypingState;
}

export function TypingArea({ state }: TypingAreaProps) {
  const { prompt, currentIndex, charResults } = state;

  return (
    <div className="typing-area">
      <div className="prompt-display">
        {prompt.split('').map((char, i) => {
          let className = 'char char-pending';
          if (charResults[i] === 'correct') {
            className = 'char char-correct';
          } else if (charResults[i] === 'incorrect') {
            className = 'char char-incorrect';
          } else if (i === currentIndex) {
            className = 'char char-current';
          }

          return (
            <span key={i} className={className}>
              {char === ' ' ? '\u00A0' : char}
            </span>
          );
        })}
      </div>
      <div className="stats-bar">
        <div className="stat">
          <span className="stat-label">Accuracy</span>
          <span className="stat-value">{state.accuracy}%</span>
        </div>
        <div className="stat">
          <span className="stat-label">WPM</span>
          <span className="stat-value">{state.wpm}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Streak</span>
          <span className="stat-value">{state.streak}</span>
        </div>
      </div>
    </div>
  );
}
