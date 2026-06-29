import { serverEnv } from './env';

const serviceHeaders = {
  'Content-Type': 'application/json',
  'x-service-api-key': serverEnv.SERVICE_API_KEY,
};

export async function fetchProducts() {
  const res = await fetch(`${serverEnv.PRODUCT_SERVICE_URL}/products`, {
    headers: serviceHeaders,
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Product service error: ${res.status}`);
  return res.json();
}

export async function createProduct(body: unknown) {
  const res = await fetch(`${serverEnv.PRODUCT_SERVICE_URL}/products`, {
    method: 'POST',
    headers: serviceHeaders,
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Product service error: ${res.status}`);
  return res.json();
}

export async function fetchOrders(internalJwt: string) {
  const res = await fetch(`${serverEnv.ORDER_SERVICE_URL}/orders`, {
    headers: {
      ...serviceHeaders,
      Authorization: `Bearer ${internalJwt}`,
    },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Order service error: ${res.status}`);
  return res.json();
}

export async function createOrder(body: unknown, internalJwt: string) {
  const res = await fetch(`${serverEnv.ORDER_SERVICE_URL}/orders`, {
    method: 'POST',
    headers: {
      ...serviceHeaders,
      Authorization: `Bearer ${internalJwt}`,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message ?? `Order service error: ${res.status}`);
  }
  return res.json();
}

export async function fetchOrderById(id: string, internalJwt: string) {
  const res = await fetch(`${serverEnv.ORDER_SERVICE_URL}/orders/${id}`, {
    headers: {
      ...serviceHeaders,
      Authorization: `Bearer ${internalJwt}`,
    },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Order service error: ${res.status}`);
  return res.json();
}
