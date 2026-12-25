import { Suspense, useMemo, useRef, type RefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import CameraRig from './CameraRig';
import type { City } from './cities';
import FlightRoute from './FlightRoute';
import { routeView } from './geo';
import LandDots from './LandDots';
import Planet from './Planet';

export interface GlobeSceneProps {
  cities: City[];
  /** Stop to fly to, as an index into `cities`. Without it the whole route is shown. */
  activeStop?: number;
  /** Draw the route only as far as the active stop, instead of all of it on a timer. */
  followStops?: boolean;
  stageRef: RefObject<HTMLElement | null>;
  /** False when off screen: rendering stops completely. */
  visible: boolean;
  animated: boolean;
  onCitySelect: (city: string) => void;
  onContextLost: () => void;
}

/** Radius in radians shown around a single city: about 550 km. */
const CITY_SPREAD = 0.086;

export default function GlobeScene({
  cities,
  activeStop,
  followStops = false,
  stageRef,
  visible,
  animated,
  onCitySelect,
  onContextLost,
}: GlobeSceneProps) {
  const labelsRef = useRef<HTMLDivElement>(null);
  const activeCity = activeStop === undefined ? undefined : cities[activeStop];
  const view = useMemo(
    () => (activeCity ? { ...activeCity, spread: CITY_SPREAD } : routeView(cities)),
    [activeCity, cities]
  );
  const routeKey = cities.map((city) => city.name).join();

  return (
    <>
      <Canvas
        flat
        dpr={[1, 1.75]}
        frameloop={!visible ? 'never' : animated ? 'always' : 'demand'}
        camera={{ fov: 35, near: 0.05, far: 10 }}
        className="cursor-grab active:cursor-grabbing"
        // Vertical swipes still scroll the page.
        style={{ touchAction: 'pan-y' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', () => {
            // Unmounting also releases the context; only react to a real loss.
            if (gl.domElement.isConnected) onContextLost();
          });
        }}
      >
        <CameraRig view={view} stageRef={stageRef} animated={animated} />
        <Planet />
        <Suspense fallback={null}>
          <LandDots />
        </Suspense>
        <FlightRoute
          key={routeKey}
          cities={cities}
          animated={animated}
          progress={followStops ? (activeStop ?? 0) : undefined}
          labelsRef={labelsRef}
        />
      </Canvas>

      {/* The route panel offers the same action to keyboard and screen reader users. */}
      <div key={routeKey} ref={labelsRef} aria-hidden className="absolute left-0 top-0 z-[5]">
        {cities.map(({ name }, i) => (
          <div key={name} className="invisible absolute left-0 top-0">
            <button
              type="button"
              tabIndex={-1}
              onClick={() => onCitySelect(name)}
              className={`absolute left-2 -top-3 cursor-pointer whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold transition-colors hover:bg-gold hover:text-navy ${
                i === activeStop ? 'bg-gold text-navy' : 'bg-navy/70 text-white'
              }`}
            >
              {name}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
