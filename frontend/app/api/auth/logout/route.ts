import { NextResponse } from 'next/server';
import { serverEnv } from '@/lib/server/env';

export async function POST(request: Request) {
  const cookie = request.headers.get('cookie') ?? '';
  await fetch(`${serverEnv.USER_SERVICE_URL}/auth/logout`, {
    method: 'POST',
    headers: { Cookie: cookie },
  });
  const response = NextResponse.json({ ok: true });
  response.cookies.set('sessionId', '', { httpOnly: true, maxAge: 0, path: '/' });
  return response;
}
