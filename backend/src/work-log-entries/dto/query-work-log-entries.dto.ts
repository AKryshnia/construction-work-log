import { IsDateString, IsIn, IsOptional } from 'class-validator';

export type SortDirection = 'asc' | 'desc';

export class QueryWorkLogEntriesDto {
  @IsOptional()
  @IsDateString()
  dateFrom?: string;

  @IsOptional()
  @IsDateString()
  dateTo?: string;

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sort?: SortDirection;
}
