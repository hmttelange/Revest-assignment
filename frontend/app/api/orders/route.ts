import { NextResponse } from 'next/server';
import { fetchOrders, createOrder } from '@/lib/server/backend-client';
import { getSessionFromCookie, mintInternalJwt } from '@/lib/server/session';

export async function GET(request: Request) {
  const session = await getSessionFromCookie(request);
  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  try {
    const internalJwt = mintInternalJwt(session.userId, session.email, session.fullName);
    const orders = await fetchOrders(internalJwt);
    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to fetch orders' },
      { status: 502 },
    );
  }
}

export async function POST(request: Request) {
  const session = await getSessionFromCookie(request);
  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const internalJwt = mintInternalJwt(session.userId, session.email, session.fullName);
    const order = await createOrder(body, internalJwt);
    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Failed to create order' },
      { status: 502 },
    );
  }
}
