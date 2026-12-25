import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import type { UserEvent } from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../test/renderApp';
import { server } from '../test/server';

async function fillForm(user: UserEvent) {
  await user.type(screen.getByLabelText(/Full Name/), 'Ada Lovelace');
  await user.type(screen.getByLabelText(/Email/), 'ada@example.com');
  await user.type(screen.getByLabelText(/Phone/), '+44 20 7946 0000');
  fireEvent.change(screen.getByLabelText(/Travel Date/), { target: { value: '2099-06-15' } });
  await user.clear(screen.getByLabelText(/Number of People/));
  await user.type(screen.getByLabelText(/Number of People/), '3');
}

async function openDialog() {
  const app = renderApp('/tour/1');
  await app.user.click(await screen.findByRole('button', { name: 'Book This Tour' }));
  return { ...app, dialog: screen.getByRole('dialog') };
}

describe('booking a tour', () => {
  it('sends the booking and shows the confirmation', async () => {
    let body: unknown;
    server.events.on('request:start', async ({ request }) => {
      if (request.method === 'POST') body = await request.clone().json();
    });
    const { user, dialog } = await openDialog();
    await fillForm(user);
    // Tour 1 costs 1,500 to 1,650 per person.
    expect(within(dialog).getByText('€4,500 – €4,950')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Confirm Booking' }));
    expect(await screen.findByText('Booking Confirmed!')).toBeInTheDocument();
    expect(document.activeElement).toHaveTextContent('Booking Confirmed!');
    expect(body).toEqual({
      customerName: 'Ada Lovelace',
      customerEmail: 'ada@example.com',
      customerPhone: '+44 20 7946 0000',
      travelDate: '2099-06-15',
      numberOfPeople: 3,
      tourId: 1,
    });

    await user.click(screen.getByRole('button', { name: 'Done' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('links errors to their fields and focuses the first one', async () => {
    const { user } = await openDialog();
    await user.click(screen.getByRole('button', { name: 'Confirm Booking' }));

    const name = screen.getByLabelText(/Full Name/);
    await waitFor(() => expect(name).toHaveAccessibleDescription('Name is required'));
    expect(name).toBeInvalid();
    expect(name).toHaveFocus();
  });

  it('keeps the entered details when the server fails', async () => {
    server.use(http.post('*/api/bookings', () => new HttpResponse(null, { status: 500 })));
    const { user } = await openDialog();
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: 'Confirm Booking' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('could not create your booking');
    expect(screen.getByLabelText(/Full Name/)).toHaveValue('Ada Lovelace');
  });

  it('closes when the browser cancels the dialog (Escape)', async () => {
    const { dialog } = await openDialog();
    fireEvent(dialog, new Event('cancel', { cancelable: true }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });
});

describe('routes', () => {
  it('opens the booking page directly by URL', async () => {
    renderApp('/booking/2');
    expect(await screen.findByRole('heading', { name: 'Reserve your adventure' })).toBeVisible();
    expect(screen.getByText('Romantic France & Italy')).toBeInTheDocument();
  });

  it('reports an unknown tour', async () => {
    renderApp('/tour/999');
    expect(await screen.findByText('Tour not found')).toBeInTheDocument();
  });

  it('reports an unknown page', async () => {
    renderApp('/nope');
    expect(await screen.findByText('Page not found')).toBeInTheDocument();
  });
});
