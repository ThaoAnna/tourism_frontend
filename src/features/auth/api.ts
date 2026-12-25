import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/api';
import type { LoginValues, RegisterValues } from './schema';

export interface SessionUser {
  name: string;
  email: string;
}

const SESSION_KEY = ['session'];

/** Kept in memory only: a refresh signs the user out until the backend has real sessions. */
export function useSession() {
  const queryClient = useQueryClient();
  const { data: user = null } = useQuery<SessionUser | null>({
    queryKey: SESSION_KEY,
    queryFn: () => null,
    enabled: false,
    gcTime: Infinity,
  });
  return { user, signOut: () => queryClient.setQueryData(SESSION_KEY, null) };
}

function useAuthMutation<Values>(path: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values: Values) => (await api.post<SessionUser>(path, values)).data,
    // Do not keep the submitted password in the mutation cache.
    gcTime: 0,
    onSuccess: (user) => queryClient.setQueryData(SESSION_KEY, user),
  });
}

export const useLogin = () => useAuthMutation<LoginValues>('/auth/login');
export const useRegister = () => useAuthMutation<RegisterValues>('/auth/register');
