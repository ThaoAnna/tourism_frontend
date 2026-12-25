import { z } from 'zod';

export const emailField = z
  .string()
  .trim()
  .min(1, 'Email is required')
  .pipe(z.email('Email is invalid'));

export const phoneField = z
  .string()
  .trim()
  .min(1, 'Phone is required')
  .regex(/^\+?[\d\s().-]{7,20}$/, 'Phone is invalid');
