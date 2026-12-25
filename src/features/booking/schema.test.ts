import { afterEach, describe, expect, it, vi } from 'vitest';
import { bookingSchema } from './schema';

const valid = {
  customerName: 'Ada Lovelace',
  customerEmail: 'ada@example.com',
  customerPhone: '+44 20 7946 0000',
  travelDate: '2030-06-15',
  numberOfPeople: 2,
};
const isValid = (change: object) => bookingSchema.safeParse({ ...valid, ...change }).success;

afterEach(() => vi.useRealTimers());

describe('bookingSchema', () => {
  it('accepts a valid booking and trims text', () => {
    expect(bookingSchema.parse({ ...valid, customerEmail: ' ada@example.com ' })).toEqual(valid);
  });

  it.each([
    { customerName: '   ' },
    { customerEmail: 'ada@' },
    { customerPhone: 'call me' },
    { travelDate: '' },
    { numberOfPeople: 0 },
    { numberOfPeople: 11 },
    { numberOfPeople: 1.5 },
    { numberOfPeople: NaN },
  ])('rejects %o', (change) => {
    expect(isValid(change)).toBe(false);
  });

  it('compares the travel date with the local day, not the UTC day', () => {
    vi.useFakeTimers();
    // Just after local midnight: in zones ahead of UTC, the UTC day is still the 14th.
    vi.setSystemTime(new Date(2030, 5, 15, 0, 30));
    expect(isValid({ travelDate: '2030-06-14' })).toBe(false);
    expect(isValid({ travelDate: '2030-06-15' })).toBe(true);
  });
});
