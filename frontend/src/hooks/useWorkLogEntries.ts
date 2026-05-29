import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  createWorkLogEntry,
  deleteWorkLogEntry,
  fetchWorkLogEntries,
  updateWorkLogEntry,
} from '@/api/workLogEntries';
import { WorkLogEntryFilters, WorkLogEntryPayload } from '@/types';

const WORK_LOG_ENTRIES_KEY = 'work-log-entries';

export function workLogEntriesQueryKey(filters: WorkLogEntryFilters) {
  return [WORK_LOG_ENTRIES_KEY, filters] as const;
}

export function useWorkLogEntries(filters: WorkLogEntryFilters) {
  return useQuery({
    queryKey: workLogEntriesQueryKey(filters),
    queryFn: () => fetchWorkLogEntries(filters),
  });
}

function useInvalidateWorkLogEntries() {
  const queryClient = useQueryClient();
  return () =>
    queryClient.invalidateQueries({ queryKey: [WORK_LOG_ENTRIES_KEY] });
}

export function useCreateWorkLogEntry() {
  const invalidate = useInvalidateWorkLogEntries();
  return useMutation({
    mutationFn: (payload: WorkLogEntryPayload) => createWorkLogEntry(payload),
    onSuccess: invalidate,
  });
}

export function useUpdateWorkLogEntry() {
  const invalidate = useInvalidateWorkLogEntries();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: WorkLogEntryPayload;
    }) => updateWorkLogEntry(id, payload),
    onSuccess: invalidate,
  });
}

export function useDeleteWorkLogEntry() {
  const invalidate = useInvalidateWorkLogEntries();
  return useMutation({
    mutationFn: (id: number) => deleteWorkLogEntry(id),
    onSuccess: invalidate,
  });
}
