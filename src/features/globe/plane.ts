import { ExtrudeGeometry, Matrix4, Quaternion, Shape, ShapeGeometry, Vector3 } from 'three';

// Right half of an airliner seen from above, nose towards +y, about one unit long.
const HALF_OUTLINE: [x: number, y: number][] = [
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

const shape = new Shape();
HALF_OUTLINE.forEach(([x, y], i) => (i === 0 ? shape.moveTo(x, y) : shape.lineTo(x, y)));
[...HALF_OUTLINE].reverse().forEach(([x, y]) => shape.lineTo(-x, y));

export const planeGeometry = new ShapeGeometry(shape);

/** The same silhouette, evenly widened, to keep the plane visible over any background. */
export const planeOutlineGeometry = new ExtrudeGeometry(shape, {
  depth: 0.001,
  bevelThickness: 0.001,
  bevelSize: 0.05,
  bevelSegments: 1,
});

/** Lays the plane flat over the globe at `position`, with its nose along `direction`. */
export function planeRotation(position: Vector3, direction: Vector3): Quaternion {
  const up = position.clone().normalize();
  const right = direction.clone().cross(up).normalize();
  const nose = up.clone().cross(right);
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(right, nose, up));
}
