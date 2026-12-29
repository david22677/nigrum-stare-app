import { cors, env, json } from '../../lib/paystack.js';

export default async function handler(req: any, res: any) {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  const authorization = req.headers?.authorization || '';
  if (!/^Bearer\s+.+$/i.test(authorization)) return json(res, 401, { error: 'No active session.' });
  try {
    const response = await fetch(`${env('SUPABASE_URL').replace(/\/$/, '')}/auth/v1/logout`, {
      method: 'POST',
      headers: { apikey: env('SUPABASE_ANON_KEY'), Authorization: authorization },
    });
    if (!response.ok) return json(res, 401, { error: 'Your session has already expired.' });
    return json(res, 200, { signed_out: true });
  } catch (error: any) {
    console.error('Sign-out error:', error.message);
    return json(res, 500, { error: 'We could not sign out securely. Please try again.' });
  }
}
