import { useQuery } from '@tanstack/react-query';
import { fetchWorkTypes } from '@/api/workTypes';

export const workTypesQueryKey = ['work-types'] as const;

export function useWorkTypes() {
  return useQuery({
    queryKey: workTypesQueryKey,
    queryFn: fetchWorkTypes,
    staleTime: 5 * 60 * 1000,
  });
}
