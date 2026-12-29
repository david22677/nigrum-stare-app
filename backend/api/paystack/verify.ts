import { cors, json, verifyAndMarkPaid } from '../../lib/paystack.js';

export default async function handler(req: any, res: any) {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  const reference = typeof req.body?.reference === 'string' ? req.body.reference : '';
  if (!/^NS-[A-Za-z0-9-]{10,100}$/.test(reference)) return json(res, 400, { error: 'Invalid payment reference.' });
  try {
    const result = await verifyAndMarkPaid(reference);
    if (!result.paid) return json(res, 402, { paid: false, message: 'Payment has not been confirmed.' });
    return json(res, 200, { paid: true, reference, amount: result.order.amount_cents, currency: 'USD' });
  } catch (error: any) {
    console.error('Payment verification error:', error.message);
    return json(res, 500, { error: 'We could not verify this payment yet. Please try again.' });
  }
}
