import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateWorkLogEntryDto {
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'workDate должен быть в формате YYYY-MM-DD',
  })
  workDate!: string;

  @Type(() => Number)
  @IsInt()
  workTypeId!: number;

  @Type(() => Number)
  @IsPositive()
  volumeValue!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(32)
  volumeUnit!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  performerName!: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  comment?: string | null;
}
