import { delay, http, HttpResponse } from 'msw';
import type { Booking, BookingRequest } from '../types';
import { getTodayDate } from '../utils/helpers';
import { toursData } from './data/tours';

/** The mock treats this address as already registered, to demo the error state. */
export const TAKEN_EMAIL = 'taken@example.com';

let nextBookingId = 1;

export const handlers = [
  http.get('*/api/tours', async () => {
    await delay();
    return HttpResponse.json(toursData);
  }),

  http.get('*/api/tours/:id', async ({ params }) => {
    await delay();
    const tour = toursData.find(({ id }) => String(id) === params.id);
    return tour
      ? HttpResponse.json(tour)
      : HttpResponse.json({ message: 'Tour not found' }, { status: 404 });
  }),

  http.post('*/api/bookings', async ({ request }) => {
    const { tourId, ...details } = (await request.json()) as BookingRequest;
    await delay();
    const tour = toursData.find(({ id }) => id === tourId);
    if (!tour) return HttpResponse.json({ message: 'Tour not found' }, { status: 404 });

    const booking: Booking = {
      ...details,
      id: nextBookingId++,
      tour,
      bookingDate: getTodayDate(),
      totalPrice: tour.totalPrice.min * details.numberOfPeople,
      status: 'confirmed',
    };
    return HttpResponse.json(booking, { status: 201 });
  }),

  http.post('*/api/auth/login', async ({ request }) => {
    const { email } = (await request.json()) as { email: string };
    await delay();
    return HttpResponse.json({ name: email.split('@')[0], email });
  }),

  http.post('*/api/auth/register', async ({ request }) => {
    const { name, email } = (await request.json()) as { name: string; email: string };
    await delay();
    return email === TAKEN_EMAIL
      ? HttpResponse.json({ message: 'This email is already registered' }, { status: 409 })
      : HttpResponse.json({ name, email }, { status: 201 });
  }),
];
