import { calculateOrder, cors, env, json, newReference, supabaseHeaders, supabaseUrl, validateCustomer, paystackRequest } from '../../lib/paystack.js';

export default async function handler(req: any, res: any) {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  try {
    const customer = validateCustomer(req.body?.customer);
    const calculated = calculateOrder(req.body?.items);
    if (!customer || !calculated) return json(res, 400, { error: 'Please check your delivery details and bag items.' });

    const reference = newReference();
    const order = {
      reference,
      email: customer.email,
      customer,
      items: calculated.items,
      amount_cents: calculated.amountCents,
      currency: 'USD',
      status: 'pending',
    };
    const saved = await fetch(supabaseUrl('orders'), {
      method: 'POST',
      headers: supabaseHeaders(),
      body: JSON.stringify(order),
    });
    if (!saved.ok) {
      const detail = await saved.text();
      throw new Error(`Could not save order: ${detail.slice(0, 300)}`);
    }

    try {
      const transaction = await paystackRequest('/transaction/initialize', {
        method: 'POST',
        body: JSON.stringify({
          email: customer.email,
          amount: calculated.amountCents,
          currency: 'USD',
          reference,
          callback_url: `${env('BACKEND_PUBLIC_URL').replace(/\/$/, '')}/api/paystack/callback`,
          channels: ['card'],
          metadata: { order_reference: reference, brand: 'NIGRUM STARE' },
        }),
      });
      return json(res, 200, {
        authorizationUrl: transaction.authorization_url,
        reference: transaction.reference,
        amount: calculated.amountCents,
        currency: 'USD',
      });
    } catch (error) {
      await fetch(supabaseUrl(`orders?reference=eq.${encodeURIComponent(reference)}`), {
        method: 'PATCH', headers: supabaseHeaders(), body: JSON.stringify({ status: 'initialization_failed' }),
      }).catch(() => undefined);
      throw error;
    }
  } catch (error: any) {
    console.error('Paystack initialization error:', error.message);
    return json(res, 500, { error: 'We could not start your payment. Please try again.' });
  }
}
