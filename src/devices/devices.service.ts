import {ConflictException,Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Device } from './entities/device.entity';
import { CreateDeviceDto } from './dto/create-device.dto';
import { DeviceStatus } from './enums/device-status.enum';
import { MarkReadyDto } from './dto/mark-ready.dto';


@Injectable()
export class DevicesService {
    constructor(@InjectRepository(Device) private deviceRepo: Repository<Device>) {}

     async create(dto: CreateDeviceDto) {
        //n° série unique (nverifiw 9bal)
        const exists = await this.deviceRepo.findOne({ where: { serialNumber: dto.serialNumber } });
        if (exists) {
            throw new ConflictException(`Un appareil avec le numéro ${dto.serialNumber} existe déjà`);
        }
        const device = this.deviceRepo.create(dto);
        return this.deviceRepo.save(device);
    }

    async markReady(id: number, dto: MarkReadyDto) {
        const device = await this.findOne(id);
        if (device.status !== DeviceStatus.REPAIRING) {
        throw new BadRequestException(`Impossible : l'appareil est en statut ${device.status} (il doit être en REPAIRING)`,
        );
    
        }
        device.status = DeviceStatus.READY;
        device.grade = dto.grade;
        return this.deviceRepo.save(device);
    }

    findAll() {
        return this.deviceRepo.find({ order: { id: 'DESC' } });
    }

    async findOne(id: number) {
        const device = await this.deviceRepo.findOne({ where: { id } });
        if (!device) throw new NotFoundException(`Aucun appareil avec l'id ${id}`);
        return device;
    }

    async remove(id: number) {
        const device = await this.findOne(id);
        await this.deviceRepo.remove(device);
        return { message: `Appareil ${id} supprimé` };
    }

}
