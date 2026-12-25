import { useMemo } from 'react';
import { AdditiveBlending, BackSide, Color } from 'three';

const vertexShader = /* glsl */ `
  varying vec3 viewNormal;
  varying vec3 viewDirection;

  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    viewNormal = normalize(normalMatrix * normal);
    viewDirection = normalize(-viewPosition.xyz);
    gl_Position = projectionMatrix * viewPosition;
  }
`;

/** Ocean that brightens towards the horizon. */
const oceanShader = /* glsl */ `
  uniform vec3 deep;
  uniform vec3 rim;
  varying vec3 viewNormal;
  varying vec3 viewDirection;

  void main() {
    float edge = 1.0 - max(dot(normalize(viewNormal), normalize(viewDirection)), 0.0);
    gl_FragColor = vec4(mix(deep, rim, pow(edge, 3.0)), 1.0);
    #include <colorspace_fragment>
  }
`;

/** Glow outside the horizon, drawn on the inside of a larger sphere. */
const atmosphereShader = /* glsl */ `
  uniform vec3 rim;
  varying vec3 viewNormal;
  varying vec3 viewDirection;

  void main() {
    float depth = max(-dot(normalize(viewNormal), normalize(viewDirection)), 0.0);
    gl_FragColor = vec4(rim, smoothstep(0.0, 0.55, depth) * 0.75);
    #include <colorspace_fragment>
  }
`;

export default function Planet() {
  const uniforms = useMemo(
    () => ({ deep: { value: new Color('#12263f') }, rim: { value: new Color('#4f8fc4') } }),
    []
  );

  return (
    <>
      <mesh>
        <sphereGeometry args={[1, 96, 96]} />
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={oceanShader}
          uniforms={uniforms}
        />
      </mesh>
      <mesh scale={1.12}>
        <sphereGeometry args={[1, 96, 96]} />
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={atmosphereShader}
          uniforms={uniforms}
          side={BackSide}
          blending={AdditiveBlending}
          transparent
          depthWrite={false}
        />
      </mesh>
    </>
  );
}
