import { NextResponse } from 'next/server';
import { fetchProducts, createProduct } from '@/lib/server/backend-client';

export async function GET() {
  try {
    const products = await fetchProducts();
    return NextResponse.json(products);
  } catch {
    return NextResponse.json({ message: 'Failed to fetch products' }, { status: 502 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const product = await createProduct(body);
    return NextResponse.json(product, { status: 201 });
  } catch {
    return NextResponse.json({ message: 'Failed to create product' }, { status: 502 });
  }
}
