import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { DeviceStatus } from '../enums/device-status.enum';
import { DeviceGrade } from '../enums/device-grade.enum';

@Entity('devices')
export class Device {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  serialNumber: string;

  @Column()
  brand: string;

  @Column()
  model: string;

  @Column({ type: 'enum', enum: DeviceStatus, default: DeviceStatus.PENDING })
  status: DeviceStatus;

  @Column({ type: 'enum', enum: DeviceGrade, default: DeviceGrade.NONE })
  grade: DeviceGrade;
}