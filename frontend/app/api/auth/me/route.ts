import { NextResponse } from 'next/server';
import { getSessionFromCookie } from '@/lib/server/session';
import { serverEnv } from '@/lib/server/env';

export async function GET(request: Request) {
  const cookie = request.headers.get('cookie') ?? '';
  const res = await fetch(`${serverEnv.USER_SERVICE_URL}/auth/me`, {
    headers: { Cookie: cookie },
    cache: 'no-store',
  });
  if (!res.ok) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  const session = await res.json();
  const userRes = await fetch(`${serverEnv.USER_SERVICE_URL}/users/${session.userId}`, {
    headers: {
      'x-service-api-key': serverEnv.SERVICE_API_KEY,
    },
    cache: 'no-store',
  });
  if (userRes.ok) {
    const user = await userRes.json();
    return NextResponse.json({ ...session, user });
  }
  return NextResponse.json(session);
}
