// Right half of an airliner seen from above, nose towards +y, about one unit long.
const HALF: [x: number, y: number][] = [
  [0, 0.5],
  [0.045, 0.43],
  [0.055, 0.34],
  [0.055, 0.15],
  [0.48, -0.12],
  [0.48, -0.21],
  [0.055, -0.08],
  [0.04, -0.33],
  [0.17, -0.44],
  [0.17, -0.5],
  [0, -0.45],
];

/** The whole silhouette as one closed ring of points. */
export const PLANE_OUTLINE: [x: number, y: number][] = [
  ...HALF,
  ...[...HALF].reverse().map(([x, y]): [number, number] => [-x, y]),
];
