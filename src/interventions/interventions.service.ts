import { Injectable, NotFoundException, NotImplementedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Intervention } from './entities/intervention.entity';
import { CreateInterventionDto } from './dto/create-intervention.dto';


@Injectable()
export class InterventionsService {
    constructor(
    @InjectRepository(Intervention) private interventionRepo: Repository<Intervention>,
    private dataSource: DataSource,
    ) {}

    async create(dto: CreateInterventionDto, technicianId: number) {
    throw new NotImplementedException('Création d\'intervention pas encore implémentée');
  }

  //liste des interventions
  async findAll() {
    const interventions = await this.interventionRepo.find({
      relations: { device: true, technician: true, interventionParts: { sparePart: true } },
      order: { date: 'DESC' },
    });
    return interventions.map((i) => this.hidePassword(i));
  }

  //chercher intervention
  async findOne(id: number) {
    const intervention = await this.interventionRepo.findOne({
      where: { id },
      relations: { device: true, technician: true, interventionParts: { sparePart: true } },
    });
    if (!intervention) throw new NotFoundException(`Aucune intervention avec l'id ${id}`);
    return this.hidePassword(intervention);
  }

  //
  private hidePassword(intervention: Intervention) {
    const { password, ...technician } = intervention.technician;
    return { ...intervention, technician };
  }

}
