import type { RouteDetail } from '../../types';
import { toCities, type City } from '../globe/cities';

export interface Stops {
  cities: City[];
  /** For each itinerary step, the index in `cities` to show. */
  cityIndexes: (number | undefined)[];
}

/** A step with no known coordinates keeps showing the previous city. */
export function toStops(details: RouteDetail[]): Stops {
  const cities: City[] = [];
  const cityIndexes = details.map(({ location }) => {
    cities.push(...toCities([location]));
    return cities.length > 0 ? cities.length - 1 : undefined;
  });
  return { cities, cityIndexes };
}
