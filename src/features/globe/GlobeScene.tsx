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
  stageRef: RefObject<HTMLElement | null>;
  /** False when off screen: rendering stops completely. */
  visible: boolean;
  animated: boolean;
  onCitySelect: (city: string) => void;
  onContextLost: () => void;
}

export default function GlobeScene({
  cities,
  stageRef,
  visible,
  animated,
  onCitySelect,
  onContextLost,
}: GlobeSceneProps) {
  const labelsRef = useRef<HTMLDivElement>(null);
  const view = useMemo(() => routeView(cities), [cities]);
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
          labelsRef={labelsRef}
        />
      </Canvas>

      {/* The route panel offers the same action to keyboard and screen reader users. */}
      <div key={routeKey} ref={labelsRef} aria-hidden className="absolute left-0 top-0 z-[5]">
        {cities.map(({ name }) => (
          <div key={name} className="invisible absolute left-0 top-0">
            <button
              type="button"
              tabIndex={-1}
              onClick={() => onCitySelect(name)}
              className="absolute left-2 -top-3 cursor-pointer whitespace-nowrap rounded-full bg-navy/70 px-2 py-0.5 text-xs font-semibold text-white transition-colors hover:bg-gold hover:text-navy"
            >
              {name}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
