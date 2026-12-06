import { IsIn } from 'class-validator';
import { DeviceGrade } from '../enums/device-grade.enum';

export class MarkReadyDto {
  @IsIn([DeviceGrade.A, DeviceGrade.B, DeviceGrade.C])
  grade: DeviceGrade;
}