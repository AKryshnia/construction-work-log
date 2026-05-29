import { Controller, Get } from '@nestjs/common';
import { WorkType } from '@prisma/client';
import { WorkTypesService } from './work-types.service';

@Controller('work-types')
export class WorkTypesController {
  constructor(private readonly workTypesService: WorkTypesService) {}

  @Get()
  findAll(): Promise<WorkType[]> {
    return this.workTypesService.findAll();
  }
}
