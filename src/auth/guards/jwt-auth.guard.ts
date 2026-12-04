import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    handleRequest(err: any, user: any, info: any) {
        if (err) throw err;

        if (info?.name === 'TokenExpiredError') {
            throw new UnauthorizedException('Token expiré, veuillez vous reconnecter');
        }
        if (info?.name === 'JsonWebTokenError') {
            throw new UnauthorizedException('Token invalide');
        }
        if (!user) {
            throw new UnauthorizedException('Vous devez être connecté');
        }
        return user;
  }
}
