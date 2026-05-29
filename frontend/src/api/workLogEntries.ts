import { WorkLogEntry, WorkLogEntryFilters, WorkLogEntryPayload } from '@/types';
import { apiFetch } from './client';

function buildQuery(filters: WorkLogEntryFilters): string {
  const params = new URLSearchParams();
  if (filters.dateFrom) params.set('dateFrom', filters.dateFrom);
  if (filters.dateTo) params.set('dateTo', filters.dateTo);
  if (filters.sort) params.set('sort', filters.sort);
  const query = params.toString();
  return query ? `?${query}` : '';
}

export function fetchWorkLogEntries(
  filters: WorkLogEntryFilters,
): Promise<WorkLogEntry[]> {
  return apiFetch<WorkLogEntry[]>(`/work-log-entries${buildQuery(filters)}`);
}

export function createWorkLogEntry(
  payload: WorkLogEntryPayload,
): Promise<WorkLogEntry> {
  return apiFetch<WorkLogEntry>('/work-log-entries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateWorkLogEntry(
  id: number,
  payload: WorkLogEntryPayload,
): Promise<WorkLogEntry> {
  return apiFetch<WorkLogEntry>(`/work-log-entries/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function deleteWorkLogEntry(id: number): Promise<{ id: number }> {
  return apiFetch<{ id: number }>(`/work-log-entries/${id}`, {
    method: 'DELETE',
  });
}
