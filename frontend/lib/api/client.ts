const fetchOptions = { credentials: 'include' as RequestCredentials };

export async function signup(payload: Record<string, unknown>) {
  const res = await fetch('/api/auth/signup', {
    ...fetchOptions,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? 'Signup failed');
  return data;
}

export async function login(payload: { email: string; password: string }) {
  const res = await fetch('/api/auth/login', {
    ...fetchOptions,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? 'Login failed');
  return data;
}

export async function getMe() {
  const res = await fetch('/api/auth/me', { ...fetchOptions, cache: 'no-store' });
  if (!res.ok) return null;
  return res.json();
}

export async function logout() {
  await fetch('/api/auth/logout', { ...fetchOptions, method: 'POST' });
}

export async function fetchProductsClient() {
  const res = await fetch('/api/products', { ...fetchOptions, cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function createOrder(items: Array<{ productId: string; quantity: number }>) {
  const res = await fetch('/api/orders', {
    ...fetchOptions,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? 'Failed to create order');
  return data;
}

export async function fetchOrdersClient() {
  const res = await fetch('/api/orders', { ...fetchOptions, cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch orders');
  return res.json();
}
