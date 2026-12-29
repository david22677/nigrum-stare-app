import { json, validPaystackSignature, verifyAndMarkPaid } from '../../lib/paystack.js';

export const config = { api: { bodyParser: false } };

async function readRawBody(req: any): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  return Buffer.concat(chunks).toString('utf8');
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  try {
    const raw = await readRawBody(req);
    const signature = req.headers['x-paystack-signature'] || '';
    if (!validPaystackSignature(raw, signature)) return json(res, 401, { error: 'Invalid signature' });
    const event = JSON.parse(raw);
    if (event.event === 'charge.success' && typeof event.data?.reference === 'string') {
      await verifyAndMarkPaid(event.data.reference);
    }
    return json(res, 200, { received: true });
  } catch (error: any) {
    console.error('Paystack webhook error:', error.message);
    return json(res, 500, { error: 'Webhook processing failed' });
  }
}
