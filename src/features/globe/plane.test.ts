import { Vector3 } from 'three';
import { expect, it } from 'vitest';
import { toCities } from './cities';
import { flightPath, toVector } from './geo';
import { planeRotation } from './plane';

it('points the nose along the route and keeps the plane level with the ground', () => {
  const [paris, athens] = toCities(['Paris', 'Athens']);
  const path = flightPath(paris, athens);
  const position = path[24];
  const rotation = planeRotation(position, path[25].clone().sub(path[23]));

  const nose = new Vector3(0, 1, 0).applyQuaternion(rotation);
  const top = new Vector3(0, 0, 1).applyQuaternion(rotation);
  // Compass direction only: the straight line to Athens dips below the horizon.
  const toAthens = toVector(athens.lat, athens.lon)
    .projectOnPlane(position.clone().normalize())
    .normalize();

  expect(nose.dot(toAthens)).toBeGreaterThan(0.99);
  expect(top.angleTo(position)).toBeCloseTo(0);
});
