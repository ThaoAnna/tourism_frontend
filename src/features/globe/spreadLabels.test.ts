import { expect, it } from 'vitest';
import { spreadLabels } from './spreadLabels';

it('separates labels that would overlap and keeps their order', () => {
  const labels = spreadLabels([
    { x: 110, y: 112 },
    { x: 100, y: 100 },
    { x: 120, y: 118 },
  ]);
  expect(labels.map(({ y }) => y)).toEqual([120, 100, 140]);
});

it('leaves distant labels alone', () => {
  const points = [
    { x: 0, y: 100 },
    { x: 300, y: 101 },
    { x: 0, y: 200 },
  ];
  expect(spreadLabels(points)).toEqual(points);
});
