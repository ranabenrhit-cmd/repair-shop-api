import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class OptionalJwtAuthGuard extends AuthGuard('jwt') {
  
  handleRequest(err: any, user: any, info: any) {
    if (err) throw err;

    //fama token ama mahouch valide 
    if (info?.name === 'TokenExpiredError') {
      throw new UnauthorizedException('Token expiré, veuillez vous reconnecter');
    }
    if (info?.name === 'JsonWebTokenError') {
      throw new UnauthorizedException('Token invalide');
    }

    //pas de token aslan 
    return user || null;
  }
}
