import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateWorkLogEntryDto } from './dto/create-work-log-entry.dto';
import { QueryWorkLogEntriesDto } from './dto/query-work-log-entries.dto';
import { UpdateWorkLogEntryDto } from './dto/update-work-log-entry.dto';
import { WorkLogEntriesService } from './work-log-entries.service';
import { WorkLogEntryResponse } from './work-log-entry.mapper';

@Controller('work-log-entries')
export class WorkLogEntriesController {
  constructor(
    private readonly workLogEntriesService: WorkLogEntriesService,
  ) {}

  @Get()
  findAll(
    @Query() query: QueryWorkLogEntriesDto,
  ): Promise<WorkLogEntryResponse[]> {
    return this.workLogEntriesService.findAll(query);
  }

  @Post()
  create(
    @Body() dto: CreateWorkLogEntryDto,
  ): Promise<WorkLogEntryResponse> {
    return this.workLogEntriesService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateWorkLogEntryDto,
  ): Promise<WorkLogEntryResponse> {
    return this.workLogEntriesService.update(id, dto);
  }

  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ id: number }> {
    return this.workLogEntriesService.remove(id);
  }
}
