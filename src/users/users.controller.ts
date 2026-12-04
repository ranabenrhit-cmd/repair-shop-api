import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from './enums/role.enum';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard) //verifina l cnx w role mta3 l user
export class UsersController {
  constructor(private usersService: UsersService) {}

  //l'admin w superadmin houma barka ynajmou ychoufou l profile mta3hom
  @Get('profile')
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  getProfile(@Req() req: any) {
    return this.usersService.getProfile(req.user.id);
  }

  //CRUD mta3 l'admin : superadmin brk ynajm y3mlhom

  @Get('admins')
  @Roles(Role.SUPERADMIN)
  findAdmins() {
    return this.usersService.findAdmins();
  }

  @Patch(':id')
  @Roles(Role.SUPERADMIN)
  updateAdmin(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateAdminDto) {
    return this.usersService.updateAdmin(id, dto);
  }

  @Delete(':id')
  @Roles(Role.SUPERADMIN)
  deleteAdmin(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.deleteAdmin(id);
  }
}