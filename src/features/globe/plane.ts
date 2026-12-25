import { ExtrudeGeometry, Matrix4, Quaternion, Shape, ShapeGeometry, Vector2, Vector3 } from 'three';
import { PLANE_OUTLINE } from './planeOutline';

const shape = new Shape(PLANE_OUTLINE.map(([x, y]) => new Vector2(x, y)));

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
