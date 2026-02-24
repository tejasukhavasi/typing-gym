// Finger assignments for each key on a standard QWERTY keyboard
// Fingers: 0=left pinky, 1=left ring, 2=left middle, 3=left index,
//          4=right index, 5=right middle, 6=right ring, 7=right pinky

export type Finger = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type Hand = 'left' | 'right';

export interface KeyInfo {
  key: string;
  finger: Finger;
  hand: Hand;
  row: number; // 0=number row, 1=top, 2=home, 3=bottom
  x: number;   // relative position for rendering
}

const fingerForKey: Record<string, Finger> = {
  // Home row
  a: 0, s: 1, d: 2, f: 3, g: 3,
  h: 4, j: 4, k: 5, l: 6, ';': 7,

  // Top row
  q: 0, w: 1, e: 2, r: 3, t: 3,
  y: 4, u: 4, i: 5, o: 6, p: 7,

  // Bottom row
  z: 0, x: 1, c: 2, v: 3, b: 3,
  n: 4, m: 4, ',': 5, '.': 6, '/': 7,

  // Space
  ' ': 3, // thumb, but we'll treat it specially
};

export const FINGER_COLORS: Record<Finger, string> = {
  0: '#FF6B6B', // left pinky - red
  1: '#FFA94D', // left ring - orange
  2: '#FFD43B', // left middle - yellow
  3: '#69DB7C', // left index - green
  4: '#4DABF7', // right index - blue
  5: '#9775FA', // right middle - purple
  6: '#FFA94D', // right ring - orange
  7: '#FF6B6B', // right pinky - red
};

export const KEYBOARD_ROWS: string[][] = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
];

export function getFingerForKey(key: string): Finger | null {
  return fingerForKey[key.toLowerCase()] ?? null;
}

export function getHandForKey(key: string): Hand | null {
  const finger = getFingerForKey(key);
  if (finger === null) return null;
  return finger <= 3 ? 'left' : 'right';
}

export function getKeyInfo(key: string): KeyInfo | null {
  const lower = key.toLowerCase();
  const finger = fingerForKey[lower];
  if (finger === undefined) return null;

  for (let row = 0; row < KEYBOARD_ROWS.length; row++) {
    const x = KEYBOARD_ROWS[row].indexOf(lower);
    if (x !== -1) {
      return {
        key: lower,
        finger,
        hand: finger <= 3 ? 'left' : 'right',
        row: row + 1, // offset since we skip number row
        x,
      };
    }
  }

  if (lower === ' ') {
    return { key: ' ', finger: 3, hand: 'left', row: 4, x: 3 };
  }

  return null;
}
