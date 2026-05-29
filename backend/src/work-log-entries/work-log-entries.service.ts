import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWorkLogEntryDto } from './dto/create-work-log-entry.dto';
import { QueryWorkLogEntriesDto } from './dto/query-work-log-entries.dto';
import { UpdateWorkLogEntryDto } from './dto/update-work-log-entry.dto';
import {
  WorkLogEntryResponse,
  toWorkLogEntryResponse,
} from './work-log-entry.mapper';

const INCLUDE_WORK_TYPE = { workType: true } as const;

function toUtcDate(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
}

@Injectable()
export class WorkLogEntriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(
    query: QueryWorkLogEntriesDto,
  ): Promise<WorkLogEntryResponse[]> {
    const { dateFrom, dateTo, sort = 'desc' } = query;

    const where: Prisma.WorkLogEntryWhereInput = {};
    if (dateFrom || dateTo) {
      where.workDate = {};
      if (dateFrom) where.workDate.gte = toUtcDate(dateFrom);
      if (dateTo) where.workDate.lte = toUtcDate(dateTo);
    }

    const entries = await this.prisma.workLogEntry.findMany({
      where,
      include: INCLUDE_WORK_TYPE,
      orderBy: [{ workDate: sort }, { id: sort }],
    });

    return entries.map(toWorkLogEntryResponse);
  }

  async create(dto: CreateWorkLogEntryDto): Promise<WorkLogEntryResponse> {
    await this.ensureWorkTypeExists(dto.workTypeId);

    const entry = await this.prisma.workLogEntry.create({
      data: {
        workDate: toUtcDate(dto.workDate),
        workTypeId: dto.workTypeId,
        volumeValue: dto.volumeValue,
        volumeUnit: dto.volumeUnit,
        performerName: dto.performerName,
        comment: dto.comment ?? null,
      },
      include: INCLUDE_WORK_TYPE,
    });

    return toWorkLogEntryResponse(entry);
  }

  async update(
    id: number,
    dto: UpdateWorkLogEntryDto,
  ): Promise<WorkLogEntryResponse> {
    if (Object.keys(dto).length === 0) {
      throw new BadRequestException('Тело запроса не должно быть пустым');
    }

    await this.ensureEntryExists(id);
    if (dto.workTypeId !== undefined) {
      await this.ensureWorkTypeExists(dto.workTypeId);
    }

    const entry = await this.prisma.workLogEntry.update({
      where: { id },
      data: {
        workDate: dto.workDate ? toUtcDate(dto.workDate) : undefined,
        workTypeId: dto.workTypeId,
        volumeValue: dto.volumeValue,
        volumeUnit: dto.volumeUnit,
        performerName: dto.performerName,
        comment: dto.comment,
      },
      include: INCLUDE_WORK_TYPE,
    });

    return toWorkLogEntryResponse(entry);
  }

  async remove(id: number): Promise<{ id: number }> {
    await this.ensureEntryExists(id);
    await this.prisma.workLogEntry.delete({ where: { id } });
    return { id };
  }

  private async ensureEntryExists(id: number): Promise<void> {
    const exists = await this.prisma.workLogEntry.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!exists) {
      throw new NotFoundException(`Запись журнала с id ${id} не найдена`);
    }
  }

  private async ensureWorkTypeExists(workTypeId: number): Promise<void> {
    const workType = await this.prisma.workType.findUnique({
      where: { id: workTypeId },
      select: { id: true },
    });
    if (!workType) {
      throw new BadRequestException(
        `Вид работ с id ${workTypeId} не найден`,
      );
    }
  }
}
