import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Unique } from 'typeorm';
import { Intervention } from './intervention.entity';
import { SparePart } from '../../parts/entities/spare-part.entity';

@Entity('intervention_parts')
@Unique(['intervention', 'sparePart']) // nafs l'pièce mtnjm tkouun kn fi intervention whda 
export class InterventionPart {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Intervention, (intervention) => intervention.interventionParts, {
        onDelete: 'CASCADE',
    })

    intervention: Intervention;

    @ManyToOne(() => SparePart, { nullable: false })
    sparePart: SparePart;

    @Column({ type: 'int', default: 1 })
  quantity: number;
}

