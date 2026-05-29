import { Module } from '@nestjs/common';
import { WorkLogEntriesController } from './work-log-entries.controller';
import { WorkLogEntriesService } from './work-log-entries.service';

@Module({
  controllers: [WorkLogEntriesController],
  providers: [WorkLogEntriesService],
})
export class WorkLogEntriesModule {}
