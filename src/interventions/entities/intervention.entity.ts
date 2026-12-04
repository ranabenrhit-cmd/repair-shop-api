import {Entity, PrimaryGeneratedColumn,Column,CreateDateColumn,ManyToOne,OneToMany,}
from 'typeorm';
import { Device } from '../../devices/entities/device.entity';
import { User } from '../../users/entities/user.entity';
import {  InterventionPart } from './intervention-part.entity';

@Entity('interventions')
export class Intervention {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()//typeORM y3abi il date whdou fil insertion 
  date: Date;

  @Column({ type: 'text' })
  description: string;

  @ManyToOne(() => Device, { nullable: false, onDelete: 'CASCADE' }) //typeORM y3ml colonne deviceId ( fk )
  device: Device;
  //nullable: false intervention lzm ykoun 3ndha appareil w technicien 
  //c'est pas logique inni nfasakh appareil w les interventions mt3ha yab9aw 

  @ManyToOne(() => User, (user) => user.interventions, { nullable: false })
  technician: User;

  @OneToMany(() => InterventionPart, (ip) => ip.intervention, { cascade: true })
  interventionParts: InterventionPart[];
}