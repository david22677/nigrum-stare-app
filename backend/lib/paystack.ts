import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';

export const PRODUCTS: Record<string, { name: string; price: number }> = {
  ns01: { name: 'SIGNATURE T-SHIRT', price: 195000 },
  ns02: { name: 'CLASSIC HOODIE', price: 307000 },
  ns03: { name: 'SWEATSHIRT & SHORTS SET', price: 272000 },
  ns04: { name: 'HEAVYWEIGHT HOODIE', price: 328000 },
  ns05: { name: 'ITALIAN PANTS', price: 223000 },
  ns06: { name: 'ESSENTIAL SHIRT', price: 174000 },
  ns07: { name: 'MODERN KAFTAN', price: 251000 },
  ns08: { name: 'TRUCKER CAP', price: 98000 },
};

export type OrderItem = { id: string; size: string; quantity: number };
export type Customer = {
  email: string; name: string; phone: string; address: string;
  city: string; region: string; country: string;
};

export function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Server configuration missing: ${name}`);
  return value;
}

export function cors(req: any, res: any): boolean {
  const origin = req.headers?.origin;
  const allowed = [
    'https://nigrum-stare-store.vercel.app',
    'https://nigrum-stare-store-nigrum-stare-app.vercel.app',
    'https://nigrum-stare-store-git-main-nigrum-stare-app.vercel.app',
    'https://nigrum-stare-store-git-fix-separate-wel-9e16b6-nigrum-stare-app.vercel.app',
    'https://nigrum-stare-store-1ri8grk0v-nigrum-stare-app.vercel.app',
  ];
  if (origin && allowed.includes(origin)) res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Max-Age', '86400');
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return true;
  }
  return false;
}

export function json(res: any, status: number, body: unknown) {
  res.status(status).setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

export function supabaseHeaders() {
  const key = env('SUPABASE_SERVICE_ROLE_KEY');
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  };
}

export function supabaseAuthUrl(path: string) {
  const configured = new URL(env('SUPABASE_URL').trim());
  const cleanPath = path.replace(/^\/+/, '');
  return `${configured.origin}/auth/v1/${cleanPath}`;
}

export function supabaseUrl(path: string) {
  const configured = new URL(env('SUPABASE_URL').trim());
  const basePath = configured.pathname.replace(/\/+$/, '');
  if (basePath && basePath !== '/rest/v1') {
    throw new Error('SUPABASE_URL must be the Supabase project URL, not a table or API endpoint.');
  }
  const cleanPath = path.replace(/^\/+/, '');
  return `${configured.origin}/rest/v1/${cleanPath}`;
}

export function validateCustomer(value: any): Customer | null {
  if (!value || typeof value !== 'object') return null;
  const keys: (keyof Customer)[] = ['email', 'name', 'phone', 'address', 'city', 'region', 'country'];
  const customer = {} as Customer;
  for (const key of keys) {
    if (typeof value[key] !== 'string' || !value[key].trim() || value[key].length > 300) return null;
    customer[key] = value[key].trim();
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) return null;
  return customer;
}

export function calculateOrder(items: any): { items: Array<OrderItem & { name: string; unitPrice: number }>; amountKobo: number } | null {
  if (!Array.isArray(items) || items.length < 1 || items.length > 30) return null;
  const normalized: Array<OrderItem & { name: string; unitPrice: number }> = [];
  let totalNaira = 0;
  for (const item of items) {
    if (!item || typeof item.id !== 'string' || !PRODUCTS[item.id]) return null;
    if (typeof item.size !== 'string' || !/^(XS|S|M|L|XL|XXL|OVERSIZED|ONE SIZE)$/i.test(item.size)) return null;
    if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) return null;
    const product = PRODUCTS[item.id];
    totalNaira += product.price * item.quantity;
    normalized.push({ id: item.id, size: item.size.toUpperCase(), quantity: item.quantity, name: product.name, unitPrice: product.price });
  }
  const amountKobo = totalNaira * 100;
  if (!Number.isSafeInteger(amountKobo) || amountKobo < 200) return null;
  return { items: normalized, amountKobo };
}

export function newReference() {
  return `NS-${Date.now()}-${randomUUID().replace(/-/g, '').slice(0, 12)}`;
}

export async function paystackRequest(path: string, init?: RequestInit) {
  const response = await fetch(`https://api.paystack.co${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${env('PAYSTACK_SECRET_KEY')}`,
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });
  const data: any = await response.json();
  if (!response.ok || data.status !== true) {
    throw new Error(data.message || 'Paystack request failed');
  }
  return data.data;
}

export async function verifyAndMarkPaid(reference: string) {
  const base = `orders?reference=eq.${encodeURIComponent(reference)}&select=*`;
  const lookup = await fetch(supabaseUrl(base), { headers: supabaseHeaders() });
  if (!lookup.ok) throw new Error('Could not retrieve order');
  const rows: any[] = await lookup.json();
  const order = rows[0];
  if (!order) throw new Error('Order not found');
  if (order.status === 'paid') return { paid: true, order };
  const transaction = await paystackRequest(`/transaction/verify/${encodeURIComponent(reference)}`);
  if (transaction.status !== 'success' || transaction.currency !== 'NGN' || transaction.amount !== order.amount_cents) {
    return { paid: false, order };
  }
  const update = await fetch(supabaseUrl(`orders?reference=eq.${encodeURIComponent(reference)}`), {
    method: 'PATCH',
    headers: supabaseHeaders(),
    body: JSON.stringify({ status: 'paid', paystack_reference: transaction.reference, paid_at: new Date().toISOString() }),
  });
  if (!update.ok) throw new Error('Payment verified but order status could not be updated');
  return { paid: true, order: { ...order, status: 'paid' } };
}

export function validPaystackSignature(rawBody: string, signature: string) {
  const expected = createHmac('sha512', env('PAYSTACK_SECRET_KEY')).update(rawBody).digest('hex');
  const a = Buffer.from(expected, 'hex');
  const b = Buffer.from(signature || '', 'hex');
  return a.length === b.length && timingSafeEqual(a, b);
}
