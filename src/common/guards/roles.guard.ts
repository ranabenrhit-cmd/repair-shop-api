import { CanActivate,ForbiddenException, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { Role } from '../../users/enums/role.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // kn mtstha9ch t3rf chnwa houa il role just il ay user connected 
    if (!requiredRoles) return true;

    // kn nstha9ou il role n3rfou chkoun houa il user connected
    const { user } = context.switchToHttp().getRequest();
    if (!user || !requiredRoles.includes(user.role)) {
        throw new ForbiddenException(`Accès refusé : rôle requis ${requiredRoles.join(' ou ')}`,);
    }
    return true;
  }
}