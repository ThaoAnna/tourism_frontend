import { Component, lazy, Suspense, useState, type ReactNode } from 'react';
import type { GlobeSceneProps } from './GlobeScene';

// Three.js is large: load it only where a globe is actually drawn.
const GlobeScene = lazy(() => import('./GlobeScene'));

let webGLSupport: boolean | undefined;

/** Also false when the browser could only render in slow software mode. */
function supportsWebGL(): boolean {
  if (webGLSupport === undefined) {
    const context = document
      .createElement('canvas')
      .getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    webGLSupport = Boolean(context);
    context?.getExtension('WEBGL_lose_context')?.loseContext();
  }
  return webGLSupport;
}

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

interface GlobeProps extends Omit<GlobeSceneProps, 'onContextLost'> {
  /** Shown when 3D is unavailable or fails. */
  fallback: ReactNode;
}

export default function Globe({ fallback, ...sceneProps }: GlobeProps) {
  const [supported, setSupported] = useState(supportsWebGL);
  if (!supported) return fallback;
  if (sceneProps.cities.length === 0) return null;

  return (
    <SceneBoundary fallback={fallback}>
      <Suspense fallback={null}>
        <GlobeScene {...sceneProps} onContextLost={() => setSupported(false)} />
      </Suspense>
    </SceneBoundary>
  );
}
