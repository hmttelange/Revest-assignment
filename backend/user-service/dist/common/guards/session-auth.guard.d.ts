import { CanActivate, ExecutionContext } from '@nestjs/common';
import { SessionService } from '../../auth/session.service';
export declare class SessionAuthGuard implements CanActivate {
    private readonly sessionService;
    constructor(sessionService: SessionService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
