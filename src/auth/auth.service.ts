import { ConflictException, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import {User} from '../users/entities/user.entity';
import { Role } from '../users/enums/role.enum';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';


@Injectable()
export class AuthService {
    constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    private jwtService: JwtService,
  ) {}
  async register(dto: RegisterDto, currentUser: { id: number; role: Role } | null) {
    // verifina l'email kn mawjoud déjà 
    const exists = await this.userRepo.findOne({ where: { email: dto.email } });
    if (exists) throw new ConflictException('Cet email est déjà utilisé');

    // bch nkhtarou il role 
    let role = Role.TECH; //par défaut tech 

    const count = await this.userRepo.count();
    if (count === 0) { // kn il base vide 
      role = Role.SUPERADMIN;// awel compte bch ykoun il superadmin 
     } else {
        // pas de cnx 
        if (!currentUser) {
            throw new UnauthorizedException('Vous devez être connecté pour créer un compte');
        }
        // ylzmk tkoun connecté entant que admin wla superadmin bch t3ml compte
        const isManager =
            currentUser.role === Role.ADMIN || currentUser.role === Role.SUPERADMIN;
        if (!isManager) {
            throw new ForbiddenException('Accès refusé : seul un admin peut créer un compte');
        }

        //ylzmk tkoun connecté entant que superadmin bch t3ml compte admin
        if (dto.role === Role.ADMIN) {
        if (currentUser.role !== Role.SUPERADMIN) {
        throw new ForbiddenException('Accès refusé : seul le superadmin peut créer un admin');
      }
      role = Role.ADMIN;
    }
}

    //bcrypt mt3 il mdp w l'enregistrement mt3 il user 
    const hashed = await bcrypt.hash(dto.password, 10);
    const user = this.userRepo.create({
      email: dto.email,
      username: dto.username,
      password: hashed,
      role,
    });
    const saved = await this.userRepo.save(user);

    //nrj3ou il result without password 
    const { password, ...result } = saved;
    return result;
  }


  //verif login 
  async login(dto: LoginDto) {
    const user = await this.userRepo.findOne({ where: { email: dto.email } });
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }

    const payload = { id: user.id, role: user.role };
    return { access_token: this.jwtService.sign(payload) };
  }
}
