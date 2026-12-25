import { useEffect, useRef, type RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils, Vector3, type PerspectiveCamera } from 'three';
import { toVector, type RouteView } from './geo';

/** Lean the camera back so the horizon stays in view. */
const TILT = MathUtils.degToRad(34);
const ROUTE_FILL = 0.44;
const NORTH = new Vector3(0, 1, 0);

interface CameraRigProps {
  view: RouteView;
  /** Empty page area the route should be centred in. */
  stageRef: RefObject<HTMLElement | null>;
  animated: boolean;
}

export default function CameraRig({ view, stageRef, animated }: CameraRigProps) {
  const size = useThree((state) => state.size);
  const canvas = useThree((state) => state.gl.domElement);
  const invalidate = useThree((state) => state.invalidate);
  const drag = useRef({ lat: 0, lon: 0 });
  // Starts far over the Atlantic, so the first view flies in to Europe.
  const current = useRef({ focus: toVector(15, -45), distance: 3.4 });
  const altitudeRef = useRef(1);

  useEffect(() => {
    drag.current = { lat: 0, lon: 0 };
    // Without animation frames are drawn on demand, so ask for one.
    invalidate();
  }, [view, invalidate]);

  useEffect(() => {
    let last: { x: number; y: number } | null = null;

    const start = (event: PointerEvent) => {
      if (event.button !== 0) return;
      last = { x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!last) return;
      const degreesPerPixel = 0.05 * altitudeRef.current;
      const { lat, lon } = drag.current;
      drag.current = {
        lat: MathUtils.clamp(lat + (event.clientY - last.y) * degreesPerPixel, -20, 20),
        lon: MathUtils.clamp(lon - (event.clientX - last.x) * degreesPerPixel, -45, 45),
      };
      last = { x: event.clientX, y: event.clientY };
      invalidate();
    };
    const stop = () => {
      last = null;
    };

    canvas.addEventListener('pointerdown', start);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);
    return () => {
      canvas.removeEventListener('pointerdown', start);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', stop);
      canvas.removeEventListener('pointercancel', stop);
    };
  }, [canvas, invalidate]);

  useFrame((state, delta) => {
    const camera = state.camera as PerspectiveCamera;
    const stage = stageRef.current;
    // Offsets are relative to the hero, which the canvas fills.
    const width = stage?.offsetWidth ?? size.width;
    const height = stage?.offsetHeight ?? size.height;
    const centreX = (stage?.offsetLeft ?? 0) + width / 2;
    const centreY = (stage?.offsetTop ?? 0) + height / 2;

    // Distance at which the route fills a set share of the stage.
    const halfFov = MathUtils.degToRad(camera.fov / 2);
    const fit =
      (view.spread * size.height) / (2 * Math.tan(halfFov) * ROUTE_FILL * Math.min(width, height));
    const altitude = MathUtils.clamp(fit, 0.55, 2.2);
    altitudeRef.current = altitude;

    const target = toVector(view.lat + drag.current.lat, view.lon + drag.current.lon);
    const { focus } = current.current;
    const ease = animated ? 1 - Math.exp(-2.2 * Math.min(delta, 0.1)) : 1;
    focus.lerp(target, ease).normalize();
    current.current.distance = MathUtils.lerp(current.current.distance, altitude, ease);

    const south = NORTH.clone().addScaledVector(focus, -NORTH.dot(focus)).normalize().negate();
    camera.position
      .copy(focus)
      .addScaledVector(focus, Math.cos(TILT) * current.current.distance)
      .addScaledVector(south, Math.sin(TILT) * current.current.distance);
    camera.up.copy(focus);
    camera.lookAt(focus);
    camera.setViewOffset(
      size.width,
      size.height,
      size.width / 2 - centreX,
      size.height / 2 - centreY,
      size.width,
      size.height
    );
  });

  return null;
}
