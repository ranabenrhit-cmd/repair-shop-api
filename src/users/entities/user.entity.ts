import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { Role } from '../enums/role.enum';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

   @Column({ unique: true })
  email: string;

  @Column()
  password: string; 

  @Column()
  username: string;

  @Column({ type: 'enum', enum: Role, default: Role.TECH })
  role: Role;
}
