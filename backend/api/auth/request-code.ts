import { cors, env, json } from '../../lib/paystack.js';

export default async function handler(req: any, res: any) {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return json(res, 400, { error: 'Enter a valid email address.' });
  }
  try {
    const response = await fetch(`${env('SUPABASE_URL').replace(/\/$/, '')}/auth/v1/otp`, {
      method: 'POST',
      headers: { apikey: env('SUPABASE_ANON_KEY'), 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, create_user: true }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error('Supabase OTP request failed:', result.msg || result.message || response.status);
      return json(res, response.status >= 500 ? 502 : response.status, { error: result.msg || result.message || 'We could not send your code. Please try again.' });
    }
    return json(res, 200, { sent: true });
  } catch (error: any) {
    console.error('OTP request error:', error.message);
    return json(res, 500, { error: 'We could not send your code. Please try again.' });
  }
}
