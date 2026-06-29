import { Injectable, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';
import { randomUUID } from 'crypto';
import { User } from '../users/entities/user.entity';
import { SessionPayload } from '../common/interfaces/session-payload.interface';

@Injectable()
export class SessionService implements OnModuleDestroy {
  private readonly redis: Redis;
  private readonly ttlSeconds: number;

  constructor() {
    this.redis = new Redis(process.env.REDIS_URL ?? 'redis://localhost:6379');
    this.ttlSeconds = Number(process.env.SESSION_TTL_SECONDS ?? 86400);
  }

  async onModuleDestroy() {
    await this.redis.quit();
  }

  async createSession(user: User): Promise<string> {
    const sessionId = randomUUID();
    const now = Date.now();
    const payload: SessionPayload = {
      userId: user.id,
      email: user.email,
      fullName: user.fullName,
      createdAt: new Date(now).toISOString(),
      expiresAt: new Date(now + this.ttlSeconds * 1000).toISOString(),
    };
    await this.redis.set(
      `session:${sessionId}`,
      JSON.stringify(payload),
      'EX',
      this.ttlSeconds,
    );
    return sessionId;
  }

  async getSession(sessionId: string): Promise<SessionPayload | null> {
    const raw = await this.redis.get(`session:${sessionId}`);
    return raw ? (JSON.parse(raw) as SessionPayload) : null;
  }

  async deleteSession(sessionId: string): Promise<void> {
    await this.redis.del(`session:${sessionId}`);
  }
}
