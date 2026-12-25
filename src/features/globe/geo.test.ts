import { describe, expect, it } from 'vitest';
import { toursData } from '../../mocks/data/tours';
import { toCities } from './cities';
import { flightPath, routeView, toVector } from './geo';

describe('toCities', () => {
  it.each(toursData.map((tour) => [tour.name, tour.route] as const))(
    'knows every stop of %s',
    (_, route) => expect(toCities(route)).toHaveLength(route.length)
  );

  it('skips unknown stops', () => {
    expect(toCities(['Paris', 'Atlantis']).map((city) => city.name)).toEqual(['Paris']);
  });
});

describe('globe geometry', () => {
  const [paris, athens] = toCities(['Paris', 'Athens']);

  it('places north up and east to the right', () => {
    expect(toVector(90, 0).y).toBeCloseTo(1);
    expect(toVector(0, 0).z).toBeCloseTo(1);
    expect(toVector(0, 90).x).toBeCloseTo(1);
  });

  it('connects both cities and stays above the ground', () => {
    const path = flightPath(paris, athens);
    expect(path[0].angleTo(toVector(paris.lat, paris.lon))).toBeCloseTo(0);
    expect(path.at(-1)!.angleTo(toVector(athens.lat, athens.lon))).toBeCloseTo(0);
    expect(Math.min(...path.map((point) => point.length()))).toBeGreaterThan(1);
  });

  it('keeps every city within the reported spread', () => {
    const cities = toCities(['Paris', 'Rome', 'Santorini']);
    const view = routeView(cities);
    const centre = toVector(view.lat, view.lon);
    for (const { lat, lon } of cities) {
      expect(centre.angleTo(toVector(lat, lon))).toBeLessThanOrEqual(view.spread);
    }
  });
});
