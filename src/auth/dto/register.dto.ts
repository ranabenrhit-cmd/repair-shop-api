import { IsEmail, IsIn, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { Role } from '../../users/enums/role.enum';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  @IsNotEmpty()
  username: string;

  //optionnel : il role ya admin ya tech ( superadmin le )
  @IsOptional()
  @IsIn([Role.ADMIN, Role.TECH])
  role?: Role;
}
