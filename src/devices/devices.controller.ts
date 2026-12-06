import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, UseGuards, Patch } from '@nestjs/common';
import { DevicesService } from './devices.service';
import { CreateDeviceDto } from './dto/create-device.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../users/enums/role.enum';
import { MarkReadyDto } from './dto/mark-ready.dto';

@Controller('devices')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DevicesController {
    constructor(private devicesService: DevicesService) {}

// ay user connected 
    @Post()
    create(@Body() dto: CreateDeviceDto) {
        return this.devicesService.create(dto);
    }
    
    //kn tech 
    @Patch(':id/ready')
    @Roles(Role.TECH)
    markReady(@Param('id', ParseIntPipe) id: number, @Body() dto: MarkReadyDto) {
    return this.devicesService.markReady(id, dto);
    }

    @Get()
    findAll() {
        return this.devicesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.devicesService.findOne(id);
    }

    //admin brk
    @Delete(':id')
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.devicesService.remove(id);
    }

}
