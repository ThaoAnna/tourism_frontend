import { describe, expect, it } from 'vitest';
import { toursData } from '../../mocks/data/tours';
import { CATEGORIES } from '../../utils/constants';
import { filterTours, parseFilters } from './filters';

const all = { query: '', style: 'all', duration: 'all' };
const ids = (filters: Partial<typeof all>) =>
  filterTours(toursData, { ...all, ...filters }).map((tour) => tour.id);

describe('filterTours', () => {
  it('returns everything by default', () => {
    expect(ids({})).toHaveLength(toursData.length);
  });

  it('matches cities on the route, ignoring case and outer spaces', () => {
    expect(ids({ query: '  SANTORINI ' })).toEqual([6, 7, 9]);
  });

  it('combines style and duration', () => {
    expect(ids({ style: 'Coastal', duration: '8-10' })).toEqual([9]);
    expect(ids({ style: 'Coastal', duration: '1-7' })).toEqual([]);
  });

  it.each([
    ['1-7', [1, 3, 4, 6]],
    ['8-10', [2, 5, 8, 9]],
    ['11+', [7, 10]],
  ])('filters duration %s', (duration, expected) => {
    expect(ids({ duration })).toEqual(expected);
  });

  it('offers a category for every tour style', () => {
    const categories = CATEGORIES.map(({ value }) => value);
    expect(toursData.filter((tour) => !categories.includes(tour.style))).toEqual([]);
  });
});

describe('parseFilters', () => {
  it('falls back to "all" for unknown values', () => {
    expect(parseFilters(new URLSearchParams('style=Nope&duration=99'))).toEqual(all);
  });
});
