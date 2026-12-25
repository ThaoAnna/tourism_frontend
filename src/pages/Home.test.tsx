import { screen, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../test/renderApp';
import { server } from '../test/server';

describe('Home', () => {
  it('loads tours and shows no invented ratings', async () => {
    renderApp();
    expect(await screen.findByText('10 tours available')).toBeInTheDocument();
    expect(screen.queryByText(/reviews/)).not.toBeInTheDocument();
  });

  it('reads filters from the URL', async () => {
    renderApp('/?style=Coastal');
    expect(await screen.findByText('1 tour available')).toBeInTheDocument();
    expect(screen.getByLabelText('Tour type')).toHaveValue('Coastal');
    expect(screen.getByRole('heading', { name: 'Coastal Europe Escape' })).toBeInTheDocument();
  });

  it('writes filters to the URL and clears them again', async () => {
    const { router, user } = renderApp();
    await screen.findByText('10 tours available');

    await user.type(screen.getByLabelText('Destination'), 'santorini');
    await user.selectOptions(screen.getByLabelText('Duration'), '11+');
    expect(await screen.findByText('1 tour available')).toBeInTheDocument();
    expect(screen.getByLabelText('Destination')).toHaveValue('santorini');
    expect(router.state.location.search).toBe('?query=santorini&duration=11%2B');

    await user.clear(screen.getByLabelText('Destination'));
    await user.selectOptions(screen.getByLabelText('Duration'), 'all');
    await waitFor(() => expect(router.state.location.search).toBe(''));
    expect(screen.getByText('10 tours available')).toBeInTheDocument();
  });

  it('recovers from a failed load', async () => {
    server.use(http.get('*/api/tours', () => new HttpResponse(null, { status: 500 })));
    const { user } = renderApp();
    expect(await screen.findByText("We couldn't load the tours.")).toBeInTheDocument();

    server.resetHandlers();
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('10 tours available')).toBeInTheDocument();
  });
});
