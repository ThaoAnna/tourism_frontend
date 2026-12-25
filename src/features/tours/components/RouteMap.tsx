import type { CSSProperties } from 'react';
import { toCities } from '../../globe/cities';
import { PLANE_OUTLINE } from '../../globe/planeOutline';
import landMapUrl from '../land-map.svg';
import { MAP_HEIGHT, MAP_WIDTH, project, routeFrame, routePath } from '../routeMap';

const planePoints = PLANE_OUTLINE.map(([x, y]) => `${x},${-y}`).join(' ');

/** Decorative: the card lists the same stops as text. */
export default function RouteMap({ route }: { route: string[] }) {
  const points = toCities(route).map(project);
  if (points.length === 0) return null;

  const frame = routeFrame(points);
  const path = routePath(points);
  // Lines and markers keep their size whatever the zoom.
  const unit = frame.height / 100;

  return (
    <svg
      viewBox={`${frame.x} ${frame.y} ${frame.width} ${frame.height}`}
      className="block aspect-[5/2] w-full mask-y-from-85% mask-y-to-100%"
      aria-hidden
    >
      <image href={landMapUrl} width={MAP_WIDTH} height={MAP_HEIGHT} opacity={0.5} />
      <path
        d={path}
        fill="none"
        className="stroke-gold"
        strokeWidth={1.5 * unit}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.6 * unit} className="fill-sand stroke-navy" strokeWidth={unit} />
      ))}
      {points.length > 1 && (
        <g
          className="route-plane"
          style={
            {
              offsetPath: `path("${path}")`,
              '--flight-time': `${1.6 + (points.length - 1) * 0.7}s`,
            } as CSSProperties
          }
        >
          <polygon
            points={planePoints}
            transform={`scale(${16 * unit})`}
            className="fill-white stroke-navy"
            strokeWidth={0.1}
            strokeLinejoin="round"
            paintOrder="stroke"
          />
        </g>
      )}
    </svg>
  );
}
