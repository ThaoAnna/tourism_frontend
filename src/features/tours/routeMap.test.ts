import { describe, expect, it } from 'vitest';
import { toursData } from '../../mocks/data/tours';
import { toCities } from '../globe/cities';
import { MAP_HEIGHT, MAP_WIDTH, project, routeFrame, routePath } from './routeMap';

describe('route map', () => {
  it.each(toursData.map((tour) => [tour.name, tour.route] as const))(
    'shows all of "%s" without leaving the drawn map',
    (_, route) => {
      const points = toCities(route).map(project);
      const frame = routeFrame(points);

      expect(points).toHaveLength(route.length);
      for (const [x, y] of points) {
        expect(x).toBeGreaterThan(frame.x);
        expect(x).toBeLessThan(frame.x + frame.width);
        expect(y).toBeGreaterThan(frame.y);
        expect(y).toBeLessThan(frame.y + frame.height);
      }
      expect(frame.x).toBeGreaterThanOrEqual(0);
      expect(frame.y).toBeGreaterThanOrEqual(0);
      expect(frame.x + frame.width).toBeLessThanOrEqual(MAP_WIDTH);
      expect(frame.y + frame.height).toBeLessThanOrEqual(MAP_HEIGHT);
    }
  );

  it('draws one curve per leg', () => {
    const points = toCities(['Paris', 'Rome', 'Athens']).map(project);
    expect(routePath(points).match(/Q/g)).toHaveLength(2);
  });
});
