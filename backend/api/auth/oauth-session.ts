import { cors, env, json, supabaseAuthUrl } from '../../lib/paystack.js';

export default async function handler(req: any, res: any) {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  const access_token = typeof req.body?.access_token === 'string' ? req.body.access_token : '';
  const refresh_token = typeof req.body?.refresh_token === 'string' ? req.body.refresh_token : '';
  if (!access_token || access_token.length > 8192 || !refresh_token || refresh_token.length > 4096) {
    return json(res, 400, { error: 'Google did not return a valid sign-in session.' });
  }
  try {
    const response = await fetch(supabaseAuthUrl('user'), {
      headers: { apikey: env('SUPABASE_ANON_KEY'), Authorization: `Bearer ${access_token}` },
    });
    const user = await response.json().catch(() => ({}));
    if (!response.ok || !user.id || !user.email) {
      return json(res, 401, { error: 'Google sign-in could not be verified. Please try again.' });
    }
    return json(res, 200, {
      access_token,
      refresh_token,
      expires_in: 3600,
      token_type: 'bearer',
      user: { id: user.id, email: user.email },
    });
  } catch (error: any) {
    console.error('OAuth session verification error:', error.message);
    return json(res, 500, { error: 'We could not complete Google sign-in. Please try again.' });
  }
}
