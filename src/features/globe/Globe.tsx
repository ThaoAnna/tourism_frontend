import { Component, lazy, Suspense, useState, type ReactNode } from 'react';
import type { GlobeSceneProps } from './GlobeScene';
import { supportsWebGL } from './webgl';

// Three.js is large: load it only where a globe is actually drawn.
const GlobeScene = lazy(() => import('./GlobeScene'));

interface SceneBoundaryProps {
  fallback: ReactNode;
  onError?: () => void;
  children: ReactNode;
}

class SceneBoundary extends Component<SceneBoundaryProps> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

interface GlobeProps extends Omit<GlobeSceneProps, 'onContextLost'> {
  /** Shown when 3D is unavailable or fails. */
  fallback?: ReactNode;
  /** Called if 3D stops working after it has started. */
  onUnavailable?: () => void;
}

export default function Globe({ fallback = null, onUnavailable, ...sceneProps }: GlobeProps) {
  const [supported, setSupported] = useState(supportsWebGL);
  if (!supported) return fallback;
  if (sceneProps.cities.length === 0) return null;

  return (
    <SceneBoundary fallback={fallback} onError={onUnavailable}>
      <Suspense fallback={null}>
        <GlobeScene
          {...sceneProps}
          onContextLost={() => {
            setSupported(false);
            onUnavailable?.();
          }}
        />
      </Suspense>
    </SceneBoundary>
  );
}
