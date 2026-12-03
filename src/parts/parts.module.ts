import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SparePart } from './entities/spare-part.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SparePart])],
  exports: [TypeOrmModule],
})
export class PartsModule {}