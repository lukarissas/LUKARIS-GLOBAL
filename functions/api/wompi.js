// Fixed sandbox amounts in Colombian pesos. Review margins before enabling live charges.
const monthlyCop = {
  'lk-one': { Starter: 160000, Professional: 280000, Enterprise: 480000 },
  'lk-pos': { Basic: 80000, Professional: 160000, Business: 280000 },
  'lk-order': { Basic: 60000, Professional: 120000, Business: 200000 },
  'lk-loyalty': { Basic: 40000, Pro: 80000, Business: 160000 },
};

const respond = (body, status = 200) => Response.json(body, {
  status,
  headers: { 'Cache-Control': 'no-store' },
});

function configuration(env) {
  if (
    env.WOMPI_SANDBOX_ENABLED === 'true' &&
    /^pub_test_[a-zA-Z0-9]+$/.test(env.WOMPI_PUBLIC_KEY ?? '') &&
    /^test_integrity_.+/.test(env.WOMPI_INTEGRITY_SECRET ?? '')
  ) return { publicKey: env.WOMPI_PUBLIC_KEY, secret: env.WOMPI_INTEGRITY_SECRET };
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
  const plans = typeof product === 'string' && Object.hasOwn(monthlyCop, product) ? monthlyCop[product] : null;
  const monthly = plans && typeof plan === 'string' && Object.hasOwn(plans, plan) ? plans[plan] : null;
  if (!monthly || !['monthly', 'annual'].includes(period)) {
    return respond({ error: 'Este plan requiere una consulta comercial.' }, 400);
  }

  const amount = monthly * (period === 'annual' ? 1080 : 100);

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
