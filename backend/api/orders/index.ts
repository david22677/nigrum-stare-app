import { cors, env, json, supabaseHeaders, supabaseUrl } from '../../lib/paystack.js';

export default async function handler(req: any, res: any) {
  if (cors(req, res)) return;
  if (req.method !== 'GET') return json(res, 405, { error: 'Method not allowed' });
  const authorization = req.headers?.authorization || '';
  const match = /^Bearer\s+(.+)$/i.exec(authorization);
  if (!match) return json(res, 401, { error: 'Please sign in to view your orders.' });
  try {
    const authResponse = await fetch(`${env('SUPABASE_URL').replace(/\/$/, '')}/auth/v1/user`, {
      headers: { apikey: env('SUPABASE_ANON_KEY'), Authorization: `Bearer ${match[1]}` },
    });
    if (!authResponse.ok) return json(res, 401, { error: 'Your session has expired. Please sign in again.' });
    const user = await authResponse.json();
    const email = typeof user.email === 'string' ? user.email.toLowerCase() : '';
    if (!email) return json(res, 401, { error: 'We could not verify your account.' });
    const query = `orders?email=eq.${encodeURIComponent(email)}&select=reference,items,amount_cents,currency,status,created_at,paid_at&order=created_at.desc&limit=50`;
    const response = await fetch(supabaseUrl(query), { headers: supabaseHeaders() });
    if (!response.ok) throw new Error('Could not retrieve customer orders');
    const orders = await response.json();
    return json(res, 200, { orders });
  } catch (error: any) {
    console.error('Customer orders error:', error.message);
    return json(res, 500, { error: 'We could not load your orders. Please try again.' });
  }
}
