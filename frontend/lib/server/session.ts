import jwt from 'jsonwebtoken';
import { serverEnv } from './env';
import { SessionPayload } from '../types/form-field.types';

export async function getSessionFromCookie(request: Request): Promise<SessionPayload | null> {
  const cookieHeader = request.headers.get('cookie') ?? '';
  const sessionId = cookieHeader.match(/sessionId=([^;]+)/)?.[1];
  if (!sessionId) return null;

  const res = await fetch(`${serverEnv.USER_SERVICE_URL}/auth/me`, {
    headers: { Cookie: `sessionId=${sessionId}` },
    cache: 'no-store',
  });
  if (!res.ok) return null;
  return res.json();
}

export function mintInternalJwt(userId: string, email: string, fullName: string): string {
  return jwt.sign({ sub: userId, email, fullName }, serverEnv.JWT_SECRET, {
    expiresIn: '60s',
  });
}
