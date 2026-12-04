import { useQuery } from '@tanstack/react-query';
import { fetchReadiness } from './api';

export const readinessQueryKey = ['health', 'ready'] as const;

export function useReadiness() {
  return useQuery({
    queryKey: readinessQueryKey,
    queryFn: fetchReadiness,
    refetchInterval: 15_000,
    retry: false,
  });
}
