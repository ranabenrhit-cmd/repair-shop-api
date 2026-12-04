import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SparePart } from './entities/spare-part.entity';
import { PartsController } from './parts.controller';
import { PartsService } from './parts.service';

@Module({
  imports: [TypeOrmModule.forFeature([SparePart])],
  exports: [TypeOrmModule],
  controllers: [PartsController],
  providers: [PartsService],
})
export class PartsModule {}