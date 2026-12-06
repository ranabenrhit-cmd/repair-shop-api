import { Body, Controller , Get, Param, ParseIntPipe, Post, Req, UseGuards} from '@nestjs/common';
import { InterventionsService } from './interventions.service';
import { CreateInterventionDto } from './dto/create-intervention.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../users/enums/role.enum';

@Controller('interventions')
@UseGuards(JwtAuthGuard, RolesGuard)

export class InterventionsController {
    constructor(private interventionsService: InterventionsService) {}

    @Post()
    @Roles(Role.TECH)
    create(@Body() dto: CreateInterventionDto, @Req() req: any) {
        //tech connected ythat automatiquement l'auteur mt3 l'intervention 
        return this.interventionsService.create(dto, req.user.id);
    }

    @Get()
    findAll() {
        return this.interventionsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.interventionsService.findOne(id);
    }


}
