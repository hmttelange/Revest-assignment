import { NextResponse } from 'next/server';
import { fetchOrderById } from '@/lib/server/backend-client';
import { getSessionFromCookie, mintInternalJwt } from '@/lib/server/session';

export async function GET(
  request: Request,
  { params }: { params: { id: string } },
) {
  const session = await getSessionFromCookie(request);
  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  try {
    const internalJwt = mintInternalJwt(session.userId, session.email, session.fullName);
    const order = await fetchOrderById(params.id, internalJwt);
    return NextResponse.json(order);
  } catch {
    return NextResponse.json({ message: 'Failed to fetch order' }, { status: 502 });
  }
}
