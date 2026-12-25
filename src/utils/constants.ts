import type { CategoryOption } from '../types';

export const CATEGORIES: CategoryOption[] = [
  { value: 'all', label: 'All Tours' },
  { value: 'Classic', label: 'Classic Tours' },
  { value: 'Romantic', label: 'Romantic Getaways' },
  { value: 'Luxury', label: 'Luxury Tours' },
  { value: 'Balanced', label: 'Balanced Tours' },
  { value: 'Cultural', label: 'Cultural Tours' },
  { value: 'Coastal', label: 'Coastal Escapes' },
  { value: 'Italy Focus', label: 'Italy Tours' },
  { value: 'Greece', label: 'Greece Tours' },
  { value: 'Mediterranean', label: 'Mediterranean Tours' },
  { value: 'Ultimate', label: 'Ultimate Tours' }
];

export const DURATION_OPTIONS: CategoryOption[] = [
  { value: 'all', label: 'Any duration' },
  { value: '1-7', label: '1–7 days' },
  { value: '8-10', label: '8–10 days' },
  { value: '11+', label: '11+ days' },
];

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled'
} as const;
