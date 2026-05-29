import { Prisma } from '@prisma/client';

type WorkLogEntryWithType = Prisma.WorkLogEntryGetPayload<{
  include: { workType: true };
}>;

export interface WorkTypeResponse {
  id: number;
  name: string;
  defaultUnit: string;
  createdAt: string;
}

export interface WorkLogEntryResponse {
  id: number;
  workDate: string;
  workTypeId: number;
  workType: WorkTypeResponse;
  volumeValue: number;
  volumeUnit: string;
  performerName: string;
  comment: string | null;
  createdAt: string;
  updatedAt: string;
}

function toDateOnly(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function toWorkLogEntryResponse(
  entry: WorkLogEntryWithType,
): WorkLogEntryResponse {
  return {
    id: entry.id,
    workDate: toDateOnly(entry.workDate),
    workTypeId: entry.workTypeId,
    workType: {
      id: entry.workType.id,
      name: entry.workType.name,
      defaultUnit: entry.workType.defaultUnit,
      createdAt: entry.workType.createdAt.toISOString(),
    },
    volumeValue: entry.volumeValue.toNumber(),
    volumeUnit: entry.volumeUnit,
    performerName: entry.performerName,
    comment: entry.comment,
    createdAt: entry.createdAt.toISOString(),
    updatedAt: entry.updatedAt.toISOString(),
  };
}
