import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { Role } from './enums/role.enum';
import { UpdateAdminDto } from './dto/update-admin.dto';

// Colonnes illy bch nraj3ouhom lil user 
const SAFE_FIELDS = { id: true, email: true, username: true, role: true };

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private userRepo: Repository<User>) {}

  async getProfile(id: number) {
    const user = await this.userRepo.findOne({ where: { id }, select: SAFE_FIELDS });
    if (!user) throw new NotFoundException('Utilisateur introuvable');
    return user;
  }

  findAdmins() {
    return this.userRepo.find({ where: { role: Role.ADMIN }, select: SAFE_FIELDS });
  }

  // On cherche uniquement parmi les ADMIN : le superadmin ne peut pas modifier un TECH ou lui-même ici
  private async findAdminOrFail(id: number) {
    const admin = await this.userRepo.findOne({ where: { id, role: Role.ADMIN } });
    if (!admin) throw new NotFoundException(`Aucun admin avec l'id ${id}`);
    return admin;
  }

  async updateAdmin(id: number, dto: UpdateAdminDto) {
    const admin = await this.findAdminOrFail(id);
    if (dto.password) dto.password = await bcrypt.hash(dto.password, 10);
    Object.assign(admin, dto);
    await this.userRepo.save(admin);
    return this.getProfile(id);
  }

  async deleteAdmin(id: number) {
    const admin = await this.findAdminOrFail(id);
    await this.userRepo.remove(admin);
    return { message: `Admin ${id} supprimé` };
  }
}
