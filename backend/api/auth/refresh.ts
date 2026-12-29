import { cors, env, json } from '../../lib/paystack.js';

export default async function handler(req: any, res: any) {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  const refresh_token = typeof req.body?.refresh_token === 'string' ? req.body.refresh_token : '';
  if (!refresh_token || refresh_token.length > 4096) return json(res, 400, { error: 'A valid session is required.' });
  try {
    const response = await fetch(`${env('SUPABASE_URL').replace(/\/$/, '')}/auth/v1/token?grant_type=refresh_token`, {
      method: 'POST',
      headers: { apikey: env('SUPABASE_ANON_KEY'), 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) return json(res, 401, { error: 'Your session has expired. Please sign in again.' });
    return json(res, 200, {
      access_token: result.access_token,
      refresh_token: result.refresh_token,
      expires_in: result.expires_in,
      token_type: result.token_type,
      user: result.user ? { id: result.user.id, email: result.user.email } : null,
    });
  } catch (error: any) {
    console.error('Session refresh error:', error.message);
    return json(res, 500, { error: 'We could not refresh your session.' });
  }
}
