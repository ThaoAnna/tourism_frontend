import type { Tour } from '../../types';
import { CATEGORIES, DURATION_OPTIONS } from '../../utils/constants';

export interface TourFilters {
  query: string;
  style: string;
  duration: string;
}

const DURATION_RANGES: Record<string, [min: number, max: number]> = {
  '1-7': [1, 7],
  '8-10': [8, 10],
  '11+': [11, Infinity],
};

const oneOf = (options: { value: string }[], value: string | null): string =>
  options.some((option) => option.value === value) ? value! : 'all';

/** URLs are user input: unknown values fall back to "all". */
export function parseFilters(params: URLSearchParams): TourFilters {
  return {
    query: params.get('query') ?? '',
    style: oneOf(CATEGORIES, params.get('style')),
    duration: oneOf(DURATION_OPTIONS, params.get('duration')),
  };
}

export function filterTours(tours: Tour[], { query, style, duration }: TourFilters): Tour[] {
  const q = query.trim().toLowerCase();
  const [min, max] = DURATION_RANGES[duration] ?? [0, Infinity];

  return tours.filter(
    (tour) =>
      (style === 'all' || tour.style === style) &&
      tour.duration >= min &&
      tour.duration <= max &&
      (!q ||
        [tour.name, tour.style, tour.description, ...tour.route].some((text) =>
          text.toLowerCase().includes(q)
        ))
  );
}
