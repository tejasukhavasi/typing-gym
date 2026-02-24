interface ProgressBarProps {
  current: number;
  total: number;
  accuracy: number;
}

export function ProgressBar({ current, total, accuracy }: ProgressBarProps) {
  const percent = total > 0 ? Math.round((current / total) * 100) : 0;

  const barColor =
    accuracy >= 90 ? '#69DB7C' : accuracy >= 70 ? '#FFD43B' : '#FF6B6B';

  return (
    <div className="progress-bar-container">
      <div className="progress-bar-track">
        <div
          className="progress-bar-fill"
          style={{ width: `${percent}%`, backgroundColor: barColor }}
        />
      </div>
      <span className="progress-bar-text">
        {current} / {total}
      </span>
    </div>
  );
}
