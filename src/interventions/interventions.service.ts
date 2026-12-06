import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InterventionPart } from './entities/intervention-part.entity';
import { DataSource, Repository } from 'typeorm';
import { Intervention } from './entities/intervention.entity';
import { CreateInterventionDto } from './dto/create-intervention.dto';
import { Device } from '../devices/entities/device.entity';
import { DeviceStatus } from '../devices/enums/device-status.enum';
import { SparePart } from '../parts/entities/spare-part.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class InterventionsService {
    constructor(
    @InjectRepository(Intervention) private interventionRepo: Repository<Intervention>,
    private dataSource: DataSource,
    ) {}

    async create(dto: CreateInterventionDto, technicianId: number) {
      const interventionId = await this.dataSource.transaction(async (manager) => {
        //piece todhher marra barka fi intervention puisque 3ana qte
        const ids = dto.parts.map((p) => p.sparePartId);
        if (new Set(ids).size !== ids.length) {
        throw new BadRequestException('Une même pièce apparaît plusieurs fois : utilisez quantity');
        }
        //nthabet ken famma appareil
        const device = await manager.findOne(Device, { where: { id: dto.deviceId } });
        if (!device) {
          throw new NotFoundException(`Aucun appareil avec l'id ${dto.deviceId}`);
        }
        //verif les pices wel qte mte3hom w ken lkahom bch ynakkess menhom
        const interventionParts: InterventionPart[] = [];
        for (const item of dto.parts) {
          const part = await manager.findOne(SparePart, { where: { id: item.sparePartId }, lock: { mode: 'pessimistic_write' } });//lock 3la lpart hatta tekmel transaction
          if (!part) {
            throw new NotFoundException(`Aucune pièce avec l'id ${item.sparePartId}`);
          }
          if (part.stock < item.quantity) {
            throw new BadRequestException(
              `Stock insuffisant pour "${part.name}" : ${part.stock} disponible(s), ${item.quantity} demandé(s)`,
          );
          }
          part.stock -= item.quantity;
          await manager.save(part);
          interventionParts.push(manager.create(InterventionPart, { sparePart: part, quantity: item.quantity }));
        }

        //l'appreil elli kaada tetsalla7
        device.status = DeviceStatus.REPAIRING;
        await manager.save(device);
        
        //ya3mel intervention signée b token mta3 tech
        const intervention = manager.create(Intervention, {
          description: dto.description,
          device,
          technician: { id: technicianId } as User,
          interventionParts,});
          const saved = await manager.save(intervention);
        return saved.id;
      });

      return this.findOne(interventionId);
    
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
