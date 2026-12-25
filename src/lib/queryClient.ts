import { QueryClient } from '@tanstack/react-query';
import { getErrorStatus } from './api';

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,
        retry: (failureCount, error) => {
          const status = getErrorStatus(error);
          // A 4xx will not fix itself, so only retry network and server errors.
          if (status && status < 500) return false;
          return failureCount < 2;
        },
      },
    },
  });
}
