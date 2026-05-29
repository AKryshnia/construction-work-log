export interface WorkType {
  id: number;
  name: string;
  defaultUnit: string;
  createdAt: string;
}

export interface WorkLogEntry {
  id: number;
  workDate: string; // ГГГГ-ММ-ДД
  workTypeId: number;
  workType: WorkType;
  volumeValue: number;
  volumeUnit: string;
  performerName: string;
  comment: string | null;
  createdAt: string;
  updatedAt: string;
}

export type SortDirection = 'asc' | 'desc';

export interface WorkLogEntryFilters {
  dateFrom?: string;
  dateTo?: string;
  sort?: SortDirection;
}

export interface WorkLogEntryPayload {
  workDate: string;
  workTypeId: number;
  volumeValue: number;
  volumeUnit: string;
  performerName: string;
  comment: string | null;
}
