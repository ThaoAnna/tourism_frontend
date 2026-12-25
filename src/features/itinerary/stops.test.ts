import { expect, it } from 'vitest';
import { toursData } from '../../mocks/data/tours';
import { toStops } from './stops';

const steps = (...locations: string[]) =>
  toStops(locations.map((location, i) => ({ day: `Day ${i + 1}`, location })));

it.each(toursData.map((tour) => [tour.name, tour.routeDetails] as const))(
  'finds a city for every step of %s',
  (_, details) => {
    expect(toStops(details).cityIndexes).toEqual(details.map((_, i) => i));
  }
);

it('stays on the previous city when a step is unknown', () => {
  const { cities, cityIndexes } = steps('Atlantis', 'Paris', 'Atlantis', 'Rome');
  expect(cities.map(({ name }) => name)).toEqual(['Paris', 'Rome']);
  expect(cityIndexes).toEqual([undefined, 0, 0, 1]);
});
