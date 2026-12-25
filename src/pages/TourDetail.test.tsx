import { screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { supportsWebGL } from '../features/globe/webgl';
import { renderApp } from '../test/renderApp';

vi.mock('../features/globe/webgl', () => ({ supportsWebGL: vi.fn(() => false) }));

describe('itinerary', () => {
  it('lists every stop without 3D', async () => {
    renderApp('/tour/1');
    expect(await screen.findByRole('heading', { name: 'Tour Itinerary' })).toBeInTheDocument();
    expect(screen.getByText('Wine region experience')).toBeInTheDocument();
    expect(screen.queryByText('Scroll to follow the route.')).not.toBeInTheDocument();
  });

  describe('with 3D', () => {
    beforeEach(() => vi.mocked(supportsWebGL).mockReturnValue(true));
    afterEach(() => vi.mocked(supportsWebGL).mockReturnValue(false));

    it('keeps every stop readable as text, in order', async () => {
      renderApp('/tour/1');
      await screen.findByText('Scroll to follow the route.');
      const stops = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
      expect(stops.filter((name) => name !== 'Price Breakdown' && name !== 'Explore')).toEqual([
        'Paris',
        'Bordeaux',
        'Monaco',
        'Zurich',
      ]);
    });
  });
});
