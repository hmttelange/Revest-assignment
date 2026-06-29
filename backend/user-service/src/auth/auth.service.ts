import { Injectable } from '@nestjs/common';
import { Response } from 'express';
import { UsersService } from '../users/users.service';
import { SessionService } from './session.service';
import { LoginDto, SignupDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly sessionService: SessionService,
  ) {}

  private getCookieOptions() {
    const maxAge = Number(process.env.SESSION_TTL_SECONDS ?? 86400) * 1000;
    return {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax' as const,
      path: '/',
      maxAge,
    };
  }

  async signup(dto: SignupDto, res: Response) {
    const user = await this.usersService.create(dto);
    const sessionId = await this.sessionService.createSession(user);
    const cookieName = process.env.SESSION_COOKIE_NAME ?? 'sessionId';
    res.cookie(cookieName, sessionId, this.getCookieOptions());
    return { user: this.usersService.sanitizeUser(user) };
  }

  async login(dto: LoginDto, res: Response) {
    const user = await this.usersService.validateCredentials(dto.email, dto.password);
    const sessionId = await this.sessionService.createSession(user);
    const cookieName = process.env.SESSION_COOKIE_NAME ?? 'sessionId';
    res.cookie(cookieName, sessionId, this.getCookieOptions());
    return { user: this.usersService.sanitizeUser(user) };
  }

  async logout(sessionId: string | undefined, res: Response) {
    if (sessionId) {
      await this.sessionService.deleteSession(sessionId);
    }
    const cookieName = process.env.SESSION_COOKIE_NAME ?? 'sessionId';
    res.clearCookie(cookieName, { path: '/' });
    return { ok: true };
  }

  async me(sessionId: string) {
    const session = await this.sessionService.getSession(sessionId);
    if (!session) return null;
    const user = await this.usersService.findOne(session.userId);
    return {
      userId: session.userId,
      email: session.email,
      fullName: session.fullName,
      user: this.usersService.sanitizeUser(user),
    };
  }
}
