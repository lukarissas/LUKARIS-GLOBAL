import { demoConsentText, products, productSlug } from '../../src/content.js';

const productIds = new Set(products.map(productSlug));
const respond = (body, status) => Response.json(body, {
  status,
  headers: { 'Cache-Control': 'no-store' },
});

export async function onRequestPost({ request, env }) {
  if (request.headers.get('Origin') !== new URL(request.url).origin) {
    return respond({ error: 'Origen no permitido.' }, 403);
  }

  let input;
  try {
    input = await request.json();
  } catch {
    return respond({ error: 'Solicitud inválida.' }, 400);
  }

  if (!input || typeof input !== 'object' || Array.isArray(input) || input.website) {
    return respond({ error: 'Solicitud inválida.' }, 400);
  }
  const clean = (value) => typeof value === 'string' ? value.trim() : '';
  const id = clean(input.id);
  const name = clean(input.name);
  const company = clean(input.company);
  const email = clean(input.email).toLowerCase();
  const product = clean(input.product);
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id) ||
      name.length < 2 || name.length > 100 || company.length < 2 || company.length > 120 ||
      email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !productIds.has(product) || input.authorized !== true) {
    return respond({ error: 'Revisa los datos y la autorización de contacto.' }, 422);
  }

  if (input.consentText !== demoConsentText) {
    return respond({ error: 'Recarga la página para leer el aviso de privacidad actualizado.' }, 409);
  }

  if (!env.SUPABASE_URL || !env.SUPABASE_SECRET_KEY) {
    return respond({ error: 'El formulario está temporalmente indisponible. Puedes escribirnos por WhatsApp.' }, 503);
  }

  try {
    const url = new URL('/rest/v1/landing_leads', env.SUPABASE_URL);
    url.searchParams.set('on_conflict', 'id');
    const result = await fetch(url, {
      method: 'POST',
      headers: {
        apikey: env.SUPABASE_SECRET_KEY,
        'Content-Type': 'application/json',
        Prefer: 'resolution=ignore-duplicates,return=minimal',
      },
      body: JSON.stringify({ id, name, company, email, product, contact_authorized: true, contact_notice: demoConsentText }),
      signal: AbortSignal.timeout(8000),
    });
    if (result.ok) return respond({ ok: true }, 201);
  } catch {
    // The visitor can retry with the same request ID.
  }
  return respond({ error: 'No pudimos guardar la solicitud. Intenta de nuevo o escríbenos por WhatsApp.' }, 502);
}
