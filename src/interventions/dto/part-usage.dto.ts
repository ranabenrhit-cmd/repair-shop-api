import { IsInt, Min } from 'class-validator';
export class PartUsageDto {
  @IsInt()
  sparePartId: number;

  @IsInt()
  @Min(1)
  quantity: number;
}
