import { z } from 'zod';
import { emailField, phoneField } from '../../lib/validation';

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  phone: phoneField,
  email: emailField,
  password: z.string().min(8, 'Use at least 8 characters'),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
