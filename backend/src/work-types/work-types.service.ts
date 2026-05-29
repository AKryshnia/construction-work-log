import { Injectable } from '@nestjs/common';
import { WorkType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WorkTypesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<WorkType[]> {
    return this.prisma.workType.findMany({ orderBy: { name: 'asc' } });
  }
}
