import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './health/health.controller';
import { PrismaModule } from './prisma/prisma.module';
import { WorkTypesModule } from './work-types/work-types.module';
import { WorkLogEntriesModule } from './work-log-entries/work-log-entries.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    WorkTypesModule,
    WorkLogEntriesModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
