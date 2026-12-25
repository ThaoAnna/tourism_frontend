import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { CatmullRomCurve3, CurvePath, TubeGeometry, Vector3, type Group, type Mesh } from 'three';
import type { City } from './cities';
import { flightPath, toVector } from './geo';
import { spreadLabels } from './spreadLabels';

const SEGMENTS_PER_LEG = 48;
const RADIAL_SEGMENTS = 6;
const INDICES_PER_SEGMENT = RADIAL_SEGMENTS * 6;
const SECONDS_PER_LEG = 0.8;
const PLANE_LOOP_SECONDS = 9;

// Transparent objects draw last, which keeps the route above the land dots.
const ON_TOP = { transparent: true, toneMapped: false };

interface FlightRouteProps {
  cities: City[];
  animated: boolean;
  /** Holds one label element per city, in route order. */
  labelsRef: RefObject<HTMLElement | null>;
}

/** Mount with a key per route: the drawing animation starts on mount. */
export default function FlightRoute({ cities, animated, labelsRef }: FlightRouteProps) {
  const planeRef = useRef<Mesh>(null);
  const markersRef = useRef<Group>(null);
  const elapsed = useRef(0);
  const projected = useRef(new Vector3());

  const positions = useMemo(
    () => cities.map((city) => toVector(city.lat, city.lon, 1.002)),
    [cities]
  );

  const { path, legs } = useMemo(() => {
    const path = new CurvePath<Vector3>();
    const legs = cities.slice(1).map((city, i) => {
      const curve = new CatmullRomCurve3(flightPath(cities[i], city));
      path.add(curve);
      return new TubeGeometry(curve, SEGMENTS_PER_LEG, 0.0016, RADIAL_SEGMENTS);
    });
    return { path, legs };
  }, [cities]);

  useEffect(() => () => legs.forEach((leg) => leg.dispose()), [legs]);

  useFrame(({ camera, size }, delta) => {
    const points = positions.map((position, i) => {
      // Keeps markers the same size on screen at every zoom level.
      markersRef.current?.children[i].scale.setScalar(camera.position.distanceTo(position));
      const { x, y } = projected.current.copy(position).project(camera);
      return { x: ((x + 1) * size.width) / 2, y: ((1 - y) * size.height) / 2 };
    });
    spreadLabels(points).forEach(({ x, y }, i) => {
      const label = labelsRef.current?.children[i] as HTMLElement | undefined;
      if (!label) return;
      label.style.transform = `translate(${x}px, ${y}px)`;
      label.style.visibility = 'visible';
    });

    elapsed.current += Math.min(delta, 0.1);
    const drawn = animated ? elapsed.current / SECONDS_PER_LEG : legs.length;

    legs.forEach((leg, i) => {
      const progress = Math.min(Math.max(drawn - i, 0), 1);
      leg.setDrawRange(0, Math.floor(progress * SEGMENTS_PER_LEG) * INDICES_PER_SEGMENT);
    });

    const plane = planeRef.current;
    if (!plane) return;
    const flying = drawn - legs.length;
    plane.visible = animated && legs.length > 0 && flying > 0;
    if (plane.visible) {
      const loop = ((flying * SECONDS_PER_LEG) / PLANE_LOOP_SECONDS) % 1;
      path.getPointAt(loop, plane.position);
    }
  });

  return (
    <>
      {legs.map((leg) => (
        <mesh key={leg.uuid} renderOrder={1} geometry={leg}>
          <meshBasicMaterial color="#f4b860" {...ON_TOP} />
        </mesh>
      ))}

      <mesh ref={planeRef} visible={false} renderOrder={3}>
        <sphereGeometry args={[0.004, 16, 16]} />
        <meshBasicMaterial color="#ffffff" {...ON_TOP} />
      </mesh>

      <group ref={markersRef}>
        {cities.map((city, i) => (
          <mesh key={city.name} position={positions[i]} renderOrder={2}>
            <sphereGeometry args={[0.0052, 16, 16]} />
            <meshBasicMaterial color="#fff7e8" {...ON_TOP} />
          </mesh>
        ))}
      </group>
    </>
  );
}
