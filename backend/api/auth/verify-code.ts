import { cors, env, json } from '../../lib/paystack.js';

export default async function handler(req: any, res: any) {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const token = typeof req.body?.token === 'string' ? req.body.token.replace(/\s/g, '') : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{6}$/.test(token)) {
    return json(res, 400, { error: 'Enter the six-digit code sent to your email.' });
  }
  try {
    const response = await fetch(`${env('SUPABASE_URL').replace(/\/$/, '')}/auth/v1/verify`, {
      method: 'POST',
      headers: { apikey: env('SUPABASE_ANON_KEY'), 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, token, type: 'email' }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      return json(res, response.status >= 500 ? 502 : 400, { error: result.msg || result.message || 'That code is invalid or has expired. Request a new one.' });
    }
    return json(res, 200, {
      access_token: result.access_token,
      refresh_token: result.refresh_token,
      expires_in: result.expires_in,
      token_type: result.token_type,
      user: result.user ? { id: result.user.id, email: result.user.email } : null,
    });
  } catch (error: any) {
    console.error('OTP verification error:', error.message);
    return json(res, 500, { error: 'We could not verify your code. Please try again.' });
  }
}
