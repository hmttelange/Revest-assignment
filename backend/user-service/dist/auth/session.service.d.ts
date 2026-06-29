import { OnModuleDestroy } from '@nestjs/common';
import { User } from '../users/entities/user.entity';
import { SessionPayload } from '../common/interfaces/session-payload.interface';
export declare class SessionService implements OnModuleDestroy {
    private readonly redis;
    private readonly ttlSeconds;
    constructor();
    onModuleDestroy(): Promise<void>;
    createSession(user: User): Promise<string>;
    getSession(sessionId: string): Promise<SessionPayload | null>;
    deleteSession(sessionId: string): Promise<void>;
}
