import { catalog } from '../../src/content.js';

const respond = (body, status = 200) => Response.json(body, {
  status,
  headers: { 'Cache-Control': 'no-store' },
});

function configuration(env) {
  const rate = Number(env.WOMPI_COP_PER_USD);
  if (
    env.WOMPI_SANDBOX_ENABLED === 'true' &&
    /^pub_test_[a-zA-Z0-9]+$/.test(env.WOMPI_PUBLIC_KEY ?? '') &&
    /^test_integrity_.+/.test(env.WOMPI_INTEGRITY_SECRET ?? '') &&
    Number.isFinite(rate) && rate > 0
  ) return { rate, publicKey: env.WOMPI_PUBLIC_KEY, secret: env.WOMPI_INTEGRITY_SECRET };
  return null;
}

export async function handleWompi(request, env) {
  const url = new URL(request.url);
  const config = configuration(env);
  if (request.method === 'GET') return respond({ enabled: Boolean(config) });
  if (request.method !== 'POST') return respond({ error: 'Método inválido.' }, 405);
  if (!config) return respond({ error: 'El pago de prueba está indisponible.' }, 503);
  if (request.headers.get('Origin') !== url.origin) return respond({ error: 'Origen inválido.' }, 403);

  const input = await request.json().catch(() => null);
  if (input?.action === 'status') return transactionStatus(input);
  if (input?.action !== 'checkout') return respond({ error: 'Solicitud inválida.' }, 400);

  const { product, plan, period } = input;
  const plans = typeof product === 'string' && Object.hasOwn(catalog, product) ? catalog[product] : null;
  const offer = product !== 'lk-commerce' && plans?.find(item => item.name === plan && !item.quote);
  if (!offer || !['monthly', 'annual'].includes(period)) {
    return respond({ error: 'Este plan requiere una consulta comercial.' }, 400);
  }

  const pesos = Math.round(offer.amount * (period === 'annual' ? 10.8 : 1) * config.rate);
  const amount = pesos * 100;
  if (!Number.isSafeInteger(amount) || amount < 100) {
    return respond({ error: 'El importe del plan está indisponible.' }, 503);
  }

  const reference = 'lktest-' + crypto.randomUUID();
  const expiration = new Date(Date.now() + 30 * 60_000).toISOString();
  const payload = new TextEncoder().encode(reference + amount + 'COP' + expiration + config.secret);
  const digest = await crypto.subtle.digest('SHA-256', payload);
  const signature = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  const checkout = new URL('https://checkout.wompi.co/p/');
  checkout.search = new URLSearchParams({
    'public-key': config.publicKey,
    'amount-in-cents': String(amount),
    currency: 'COP',
    reference,
    'signature:integrity': signature,
    'expiration-time': expiration,
    'redirect-url': new URL('/precios/', url.origin).href,
  });
  return respond({
    url: checkout.href,
    reference,
    amount,
    widget: {
      publicKey: config.publicKey,
      currency: 'COP',
      amountInCents: amount,
      reference,
      expirationTime: expiration,
      signature: { integrity: signature },
    },
  });
}

async function transactionStatus({ id, reference, amount }) {
  if (
    typeof id !== 'string' || !/^[a-zA-Z0-9-]{1,100}$/.test(id) ||
    typeof reference !== 'string' || !/^lktest-[0-9a-f-]{36}$/.test(reference) ||
    !Number.isSafeInteger(amount) || amount < 100
  ) return respond({ error: 'Referencia de pago inválida.' }, 400);

  try {
    const result = await fetch('https://sandbox.wompi.co/v1/transactions/' + id, {
      signal: AbortSignal.timeout(8000),
    });
    if (!result.ok) return respond({ error: 'Wompi aún no pudo confirmar el pago.' }, 502);
    const { data } = await result.json();
    if (data?.id !== id || data.reference !== reference || data.currency !== 'COP' || data.amount_in_cents !== amount) {
      return respond({ error: 'La transacción no coincide con tu pago de prueba.' }, 404);
    }
    return respond({ status: data.status });
  } catch {
    return respond({ error: 'No pudimos consultar el pago. Intenta de nuevo.' }, 502);
  }
}

export const onRequest = ({ request, env }) => handleWompi(request, env);
