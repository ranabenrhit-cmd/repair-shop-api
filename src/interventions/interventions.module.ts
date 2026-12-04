import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Intervention } from './entities/intervention.entity';
import { InterventionPart } from './entities/intervention-part.entity';

@Module({
     imports: [TypeOrmModule.forFeature([Intervention, InterventionPart])],
})
export class InterventionsModule {}
