import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Intervention } from './entities/intervention.entity';
import { InterventionPart } from './entities/intervention-part.entity';
import { InterventionsController } from './interventions.controller';
import { InterventionsService } from './interventions.service';

@Module({
     imports: [TypeOrmModule.forFeature([Intervention, InterventionPart])],
     controllers: [InterventionsController],
     providers: [InterventionsService],
})
export class InterventionsModule {}
