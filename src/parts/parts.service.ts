import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SparePart } from './entities/spare-part.entity';
import { CreatePartDto } from './dto/create-part.dto';
import { UpdatePartDto } from './dto/update-part.dto';
import { AnyCaaRecord } from 'dns';

@Injectable()
export class PartsService {
    constructor(@InjectRepository(SparePart) private partRepo: Repository<SparePart>) {}

  findAll() {
    return this.partRepo.find({ order: { name: 'ASC' } });
  }

  async findOne(id: number) {
    const part = await this.partRepo.findOne({ where: { id } });
    if (!part) throw new NotFoundException(`Aucune pièce avec l'id ${id}`);
    return part;
  }

  create(dto: CreatePartDto) {
    const part = this.partRepo.create(dto);
    return this.partRepo.save(part);
  }

  async update(id: number, dto: UpdatePartDto) {
    const part = await this.findOne(id);
    Object.assign(part, dto);
    return this.partRepo.save(part);
  }

  async remove(id: number) {
    const part = await this.findOne(id);
    try {
      await this.partRepo.remove(part);
    } catch (error : any) {
      // La pièce est déjà utilisée dans une intervention : MySQL bloque la suppression
      if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        throw new ConflictException(
          'Impossible de supprimer cette pièce : elle est utilisée dans des interventions',
        );
      }
      throw error;
    }
    return { message: `Pièce ${id} supprimée` };
  }

}
