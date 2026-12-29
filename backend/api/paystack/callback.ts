import { json } from '../../lib/paystack.js';

export default function handler(req: any, res: any) {
  if (req.method !== 'GET') return json(res, 405, { error: 'Method not allowed' });
  const reference = typeof req.query?.reference === 'string' ? req.query.reference : '';
  if (!/^NS-[A-Za-z0-9-]{10,100}$/.test(reference)) {
    return res.status(400).send('Invalid payment reference. You can return to NIGRUM STARE.');
  }
  const appScheme = process.env.APP_RETURN_SCHEME || 'mobileapp';
  return res.redirect(302, `${appScheme}://payment/callback?reference=${encodeURIComponent(reference)}`);
}
