export interface ScreenPoint {
  x: number;
  y: number;
}

const LINE_HEIGHT = 20;
const LABEL_WIDTH = 90;

/** Moves labels of nearby cities down just enough that they do not cover each other. */
export function spreadLabels(points: ScreenPoint[]): ScreenPoint[] {
  const result = points.map((point) => ({ ...point }));
  const placed: ScreenPoint[] = [];
  for (const label of [...result].sort((a, b) => a.y - b.y)) {
    for (const other of placed) {
      const overlaps =
        Math.abs(other.x - label.x) < LABEL_WIDTH && Math.abs(other.y - label.y) < LINE_HEIGHT;
      if (overlaps) label.y = other.y + LINE_HEIGHT;
    }
    placed.push(label);
    placed.sort((a, b) => a.y - b.y);
  }
  return result;
}
