import { NextResponse } from 'next/server';
import { serverEnv } from '@/lib/server/env';

export async function POST(request: Request) {
  const body = await request.json();
  const upstream = await fetch(`${serverEnv.USER_SERVICE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await upstream.json();
  const response = NextResponse.json(data, { status: upstream.status });
  const setCookie = upstream.headers.get('set-cookie');
  if (setCookie) response.headers.set('set-cookie', setCookie);
  return response;
}
