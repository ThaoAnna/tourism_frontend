import { useMutation } from '@tanstack/react-query';
import api from '../../lib/api';
import type { Booking, BookingRequest } from '../../types';

export const bookingService = {
  create: async (booking: BookingRequest): Promise<Booking> =>
    (await api.post<Booking>('/bookings', booking)).data,

  getByEmail: async (email: string): Promise<Booking[]> =>
    (await api.get<Booking[]>(`/bookings/customer/${encodeURIComponent(email)}`)).data,

  getAll: async (): Promise<Booking[]> => (await api.get<Booking[]>('/bookings')).data,
};

export function useCreateBooking() {
  return useMutation({ mutationFn: bookingService.create });
}

export const BOOKING_FAILED_MESSAGE = 'We could not create your booking. Please try again.';
