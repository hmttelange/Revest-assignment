import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class ServiceApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-service-api-key'];
    if (!apiKey || apiKey !== process.env.SERVICE_API_KEY) {
      throw new UnauthorizedException('Invalid or missing service API key');
    }
    return true;
  }
}
