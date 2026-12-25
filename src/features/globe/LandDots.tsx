import { useMemo } from 'react';
import { useLoader, useThree } from '@react-three/fiber';
import { BufferAttribute, BufferGeometry, Color, FileLoader } from 'three';
import { toVector } from './geo';
import landDotsUrl from './land-dots.bin?url';

const vertexShader = /* glsl */ `
  attribute float size;
  uniform float viewportHeight;
  varying float facing;

  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vec3 normalDirection = normalize(normalMatrix * position);
    facing = dot(normalDirection, normalize(-viewPosition.xyz));
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = size * projectionMatrix[1][1] * viewportHeight * 0.5 / -viewPosition.z;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 color;
  varying float facing;

  void main() {
    float distanceToCentre = length(gl_PointCoord - 0.5);
    float alpha = 1.0 - smoothstep(0.38, 0.5, distanceToCentre);
    alpha *= smoothstep(0.0, 0.45, facing);
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;

const EUROPE_DOT = 0.0042;
const WORLD_DOT = 0.0062;

const loadAsBuffer = (loader: FileLoader<unknown>) => {
  loader.setResponseType('arraybuffer');
};

export default function LandDots() {
  const buffer = useLoader(FileLoader, landDotsUrl, loadAsBuffer) as ArrayBuffer;
  const height = useThree(({ size, viewport }) => size.height * viewport.dpr);

  const geometry = useMemo(() => {
    const dots = new Int16Array(buffer);
    const count = dots.length / 2;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const lat = dots[i * 2] / 100;
      const lon = dots[i * 2 + 1] / 100;
      toVector(lat, lon, 1.001).toArray(positions, i * 3);
      // Matches the finer grid used by scripts/generate-land-dots.mjs.
      const inEurope = lat >= 33 && lat <= 72 && lon >= -12 && lon <= 45;
      sizes[i] = inEurope ? EUROPE_DOT : WORLD_DOT;
    }
    return new BufferGeometry()
      .setAttribute('position', new BufferAttribute(positions, 3))
      .setAttribute('size', new BufferAttribute(sizes, 1));
  }, [buffer]);

  const uniforms = useMemo(
    () => ({ color: { value: new Color('#8fb3d1') }, viewportHeight: { value: 1 } }),
    []
  );

  return (
    <points geometry={geometry}>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        uniforms-viewportHeight-value={height}
        transparent
        depthWrite={false}
        // The globe would cut flat dots in half; the shader hides the far side instead.
        depthTest={false}
      />
    </points>
  );
}
