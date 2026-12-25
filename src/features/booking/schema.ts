import { z } from 'zod';
import { emailField, phoneField } from '../../lib/validation';
import { getTodayDate } from '../../utils/helpers';

export const MAX_TRAVELERS = 10;

export const bookingSchema = z.object({
  customerName: z.string().trim().min(1, 'Name is required'),
  customerEmail: emailField,
  customerPhone: phoneField,
  // ISO dates compare correctly as strings.
  travelDate: z
    .string()
    .min(1, 'Travel date is required')
    .refine((date) => date >= getTodayDate(), 'Travel date cannot be in the past'),
  numberOfPeople: z
    .number('Enter the number of travelers')
    .int('Enter a whole number')
    .min(1, 'At least 1 person required')
    .max(MAX_TRAVELERS, `Up to ${MAX_TRAVELERS} people per booking`),
});

export type BookingValues = z.infer<typeof bookingSchema>;
