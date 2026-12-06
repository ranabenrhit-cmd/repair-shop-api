import { Type } from 'class-transformer';
import { IsArray, IsInt, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { PartUsageDto } from './part-usage.dto';

export class CreateInterventionDto {
  @IsInt()
  deviceId: number;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsArray()
  @ValidateNested({ each: true }) //validation mt3 kol element 
  @Type(() => PartUsageDto) 
  parts: PartUsageDto[];
}