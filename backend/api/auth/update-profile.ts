import { cors, env, json, supabaseAuthUrl } from '../../lib/paystack.js';
export default async function handler(req: any, res: any) {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  const access_token = typeof req.body?.access_token === 'string' ? req.body.access_token : '';
  const full_name = typeof req.body?.full_name === 'string' ? req.body.full_name.trim().replace(/\s+/g, ' ') : '';
  if (!access_token || access_token.length > 8192) return json(res, 401, { error: 'Please sign in again.' });
  if (!full_name || full_name.length > 100) return json(res, 400, { error: 'Enter your name (maximum 100 characters).' });
  try {
    const response = await fetch(supabaseAuthUrl('user'), { method: 'PUT', headers: { apikey: env('SUPABASE_ANON_KEY'), Authorization: `Bearer ${access_token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ data: { full_name } }) });
    const user = await response.json().catch(() => ({}));
    if (!response.ok || !user.id) return json(res, 400, { error: user.msg || user.message || 'We could not save your account name.' });
    return json(res, 200, { full_name: user.user_metadata?.full_name || full_name });
  } catch (error: any) {
    console.error('Profile update error:', error.message);
    return json(res, 500, { error: 'We could not save your account name. Please try again.' });
  }
}