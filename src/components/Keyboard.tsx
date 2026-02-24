import { KEYBOARD_ROWS, getFingerForKey, FINGER_COLORS } from '../utils/keyboard';

interface KeyboardProps {
  targetKey: string | null;
  lastKeyCorrect: boolean | null;
  showFingerHints: boolean;
}

export function Keyboard({ targetKey, lastKeyCorrect, showFingerHints }: KeyboardProps) {
  const targetLower = targetKey?.toLowerCase() ?? null;

  return (
    <div className="keyboard">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard-row" style={{ paddingLeft: `${rowIndex * 20}px` }}>
          {row.map((key) => {
            const finger = getFingerForKey(key);
            const isTarget = key === targetLower;
            const fingerColor = finger !== null ? FINGER_COLORS[finger] : '#ccc';

            return (
              <div
                key={key}
                className={`key ${isTarget ? 'key-target' : ''} ${
                  isTarget && lastKeyCorrect === true ? 'key-correct' : ''
                } ${isTarget && lastKeyCorrect === false ? 'key-incorrect' : ''}`}
                style={{
                  backgroundColor: showFingerHints ? `${fingerColor}30` : undefined,
                  borderColor: isTarget ? fingerColor : undefined,
                  borderWidth: isTarget ? '3px' : undefined,
                }}
              >
                <span className="key-label">{key === ';' ? ';' : key.toUpperCase()}</span>
                {showFingerHints && isTarget && (
                  <span className="key-finger" style={{ color: fingerColor }}>
                    {finger !== null && finger <= 3 ? 'L' : 'R'}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ))}
      {/* Space bar */}
      <div className="keyboard-row" style={{ paddingLeft: '60px' }}>
        <div
          className={`key key-space ${targetLower === ' ' ? 'key-target' : ''}`}
          style={{
            borderColor: targetLower === ' ' ? '#69DB7C' : undefined,
            borderWidth: targetLower === ' ' ? '3px' : undefined,
          }}
        >
          SPACE
        </div>
      </div>
    </div>
  );
}
