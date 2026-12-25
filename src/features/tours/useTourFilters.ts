import { useSearchParams } from 'react-router';
import { parseFilters, type TourFilters } from './filters';

/** Filters live in the URL, so a filtered view survives refresh and can be shared. */
export function useTourFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const setFilter = (key: keyof TourFilters, value: string) => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (!value || value === 'all') next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: true, preventScrollReset: true }
    );
  };

  return { filters: parseFilters(searchParams), setFilter };
}
