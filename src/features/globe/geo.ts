import { Vector3 } from 'three';
import type { City } from './cities';

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

/** Position on a globe of radius 1: north is +y and (0°, 0°) faces +z. */
export function toVector(lat: number, lon: number, radius = 1): Vector3 {
  const phi = toRadians(lat);
  const lambda = toRadians(lon);
  return new Vector3(
    Math.cos(phi) * Math.sin(lambda),
    Math.sin(phi),
    Math.cos(phi) * Math.cos(lambda)
  ).multiplyScalar(radius);
}

/** Great-circle path between two cities, lifted in the middle like a flight. */
export function flightPath(from: City, to: City, segments = 48): Vector3[] {
  const start = toVector(from.lat, from.lon);
  const end = toVector(to.lat, to.lon);
  const angle = start.angleTo(end);
  const lift = angle * 0.22;

  return Array.from({ length: segments + 1 }, (_, i) => {
    const t = i / segments;
    return start
      .clone()
      .multiplyScalar(Math.sin((1 - t) * angle))
      .addScaledVector(end, Math.sin(t * angle))
      .normalize()
      .multiplyScalar(1.002 + lift * Math.sin(Math.PI * t));
  });
}

export interface RouteView {
  lat: number;
  lon: number;
  /** Angle in radians from the centre to the farthest city. */
  spread: number;
}

/** Where to look so that every city on a route is in view. */
export function routeView(cities: City[]): RouteView {
  const lats = cities.map((city) => city.lat);
  const lons = cities.map((city) => city.lon);
  const middle = (values: number[]) => (Math.min(...values) + Math.max(...values)) / 2;
  const lat = middle(lats);
  const lon = middle(lons);
  const centre = toVector(lat, lon);
  return {
    lat,
    lon,
    spread: Math.max(...cities.map((city) => centre.angleTo(toVector(city.lat, city.lon)))),
  };
}
