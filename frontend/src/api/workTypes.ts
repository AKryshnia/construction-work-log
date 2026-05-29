import { WorkType } from '@/types';
import { apiFetch } from './client';

export function fetchWorkTypes(): Promise<WorkType[]> {
  return apiFetch<WorkType[]>('/work-types');
}
