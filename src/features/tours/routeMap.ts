import type { City } from '../globe/cities';

type Point = [x: number, y: number];

// Must match MAP in scripts/generate-land-dots.mjs, which draws land-map.svg.
const NORTH = 60;
const WEST = -30;
const LON_SCALE = 0.725;
const UNITS_PER_DEGREE = 10;

export const MAP_WIDTH = (56 - WEST) * LON_SCALE * UNITS_PER_DEGREE;
export const MAP_HEIGHT = (NORTH - 28) * UNITS_PER_DEGREE;

/** Width over height, unless the map is given another shape. */
export const MAP_ASPECT = 2.5;
/** Stops short routes from zooming in until the dots no longer read as a map. */
const MIN_HEIGHT = 70;

export function project({ lat, lon }: City): Point {
  return [(lon - WEST) * LON_SCALE * UNITS_PER_DEGREE, (NORTH - lat) * UNITS_PER_DEGREE];
}

/** The part of the map to show so the whole route fits with room around it. */
export function routeFrame(points: Point[], aspect = MAP_ASPECT) {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const [left, right, top, bottom] = [
    Math.min(...xs),
    Math.max(...xs),
    Math.min(...ys),
    Math.max(...ys),
  ];
  const height = Math.max(MIN_HEIGHT, (bottom - top) * 1.5, ((right - left) * 1.35) / aspect);
  const width = height * aspect;
  return { x: (left + right - width) / 2, y: (top + bottom - height) / 2, width, height };
}

/** One SVG path through every stop, each leg bowed like a flight. */
export function routePath(points: Point[]): string {
  return points
    .map(([x, y], i) => {
      if (i === 0) return `M${x.toFixed(1)} ${y.toFixed(1)}`;
      const [fromX, fromY] = points[i - 1];
      const controlX = (fromX + x) / 2 + (y - fromY) * 0.2;
      const controlY = (fromY + y) / 2 - (x - fromX) * 0.2;
      return `Q${controlX.toFixed(1)} ${controlY.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join('');
}
