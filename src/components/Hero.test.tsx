import { screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../test/renderApp';

// jsdom has no WebGL, so these also prove the routes work without the globe.
describe('featured routes', () => {
  it('steps through tours in both directions', async () => {
    const { user } = renderApp();
    const panel = within(await screen.findByRole('region', { name: 'Featured routes' }));
    expect(panel.getByText('Route 1 of 10')).toBeInTheDocument();

    await user.click(panel.getByRole('button', { name: 'Next route' }));
    expect(panel.getByRole('heading')).toHaveTextContent('Romantic France & Italy');
    expect(panel.getByRole('link', { name: 'View tour' })).toHaveAttribute('href', '/tour/2');

    await user.click(panel.getByRole('button', { name: 'Previous route' }));
    await user.click(panel.getByRole('button', { name: 'Previous route' }));
    expect(panel.getByText('Route 10 of 10')).toBeInTheDocument();
  });

  it('shows every tour for a city, clearing other filters', async () => {
    const { router, user } = renderApp('/?style=Coastal');
    const panel = within(await screen.findByRole('region', { name: 'Featured routes' }));

    await user.click(panel.getByRole('button', { name: 'Zurich' }));
    await waitFor(() => expect(router.state.location.search).toBe('?query=Zurich'));
    expect(await screen.findByText('3 tours available')).toBeInTheDocument();
    expect(screen.getByLabelText('Destination')).toHaveValue('Zurich');
  });
});
