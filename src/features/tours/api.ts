import { queryOptions, useQuery, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/api';
import type { Tour } from '../../types';

export const tourQueries = {
  list: () =>
    queryOptions({
      queryKey: ['tours'],
      queryFn: async ({ signal }) => (await api.get<Tour[]>('/tours', { signal })).data,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: ['tours', id],
      queryFn: async ({ signal }) =>
        (await api.get<Tour>(`/tours/${encodeURIComponent(id)}`, { signal })).data,
    }),
};

export function useTours() {
  return useQuery(tourQueries.list());
}

/** Seeds from the cached list so opening a tour from the home page renders instantly. */
export function useTour(id: string) {
  const queryClient = useQueryClient();
  const listKey = tourQueries.list().queryKey;

  return useQuery({
    ...tourQueries.detail(id),
    initialData: () =>
      queryClient.getQueryData(listKey)?.find((tour) => String(tour.id) === id),
    initialDataUpdatedAt: () => queryClient.getQueryState(listKey)?.dataUpdatedAt,
  });
}
