// src/utils/helpers.ts (FRONTEND)
export const formatPrice = (price: number): string => {
  return `€${price.toLocaleString('en-US')}`; // Display formatting for UI
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
};

export const calculateTotalPrice = (price: number, people: number): number => {
  return price * people; // Client-side calculation
};

export const calculateTotalPriceRange = (
  priceMin: number,
  priceMax: number,
  people: number
): { min: number; max: number } => ({
  min: priceMin * people,
  max: priceMax * people,
});

export const getTodayDate = (): string => {
  // Local calendar day: toISOString() is UTC and can be off by one.
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};
