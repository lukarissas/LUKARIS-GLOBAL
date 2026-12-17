import { onRequestPost } from './functions/api/demo.js';
import { handleWompi } from './functions/api/wompi.js';

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === '/api/wompi') return handleWompi(request, env);
    if (new URL(request.url).pathname !== '/api/demo') {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== 'POST') {
      return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    }

    if (env.LANDING_DEMO_ENABLED !== 'true') {
      return Response.json({ error: 'El formulario está temporalmente indisponible.' }, {
        status: 503,
        headers: { 'Cache-Control': 'no-store' },
      });
    }

    return onRequestPost({ request, env });
  },
};
