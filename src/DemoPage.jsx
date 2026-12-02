import React, { useEffect, useState } from 'react';
import DemoForm from './DemoForm';
import { catalog, products, productSlug } from './content';

export function demoPath(base, product, plan, billing) {
  const params = new URLSearchParams();
  if (product) params.set('producto', product);
  if (plan) params.set('plan', plan);
  if (billing) params.set('periodo', billing);
  return base + 'demo/' + (params.size ? '?' + params : '');
}

function selectedContext(search) {
  const params = new URLSearchParams(search);
  const slug = params.get('producto') ?? '';
  const product = products.find(item => productSlug(item) === slug);
  const plan = product && catalog[slug].find(item => item.name === params.get('plan'));
  const period = params.get('periodo');
  return { slug: product ? slug : '', plan, period: period === 'mensual' || period === 'anual' ? period : '' };
}

export default function DemoPage({ base, formEnabled, privacyUrl, whatsappLink }) {
  const [context, setContext] = useState(() => selectedContext(window.location.search));
  const product = products.find(item => productSlug(item) === context.slug);
  const message = product
    ? 'Hola, me interesa una demostración de ' + product.name + (context.plan
      ? ', plan ' + context.plan.name + (context.period ? ', con facturación ' + context.period : '')
      : '') + '.'
    : 'Hola, me gustaría solicitar una demostración del ecosistema Lukaris.';
  const whatsappUrl = whatsappLink(message);

  useEffect(() => { document.title = 'Solicitar una demo | LUKARIS ONE'; }, []);

  return <main id="contenido" className="wrap demo-page">
    <div><p className="eyebrow">Conoce el ecosistema</p>
      <h1>Solicita una demo</h1>
      <p className="intro">Cuéntanos qué producto te interesa y te mostramos cómo encaja en la operación de tu negocio.</p>
      <a href={base + 'precios/'}>Volver a planes y precios</a>
    </div>
    <section className="card demo-options" aria-labelledby="demo-contact-title">
      <h2 id="demo-contact-title">Elige qué quieres ver</h2>
      <label htmlFor="demo-product">Producto de interés</label>
      <select id="demo-product" value={context.slug} onChange={event => {
        const slug = event.target.value;
        setContext({ slug, plan: null, period: '' });
        window.history.replaceState(null, '', demoPath(base, slug));
      }}>
        <option value="">Quiero conocer las opciones</option>
        {products.map(item => <option key={item.name} value={productSlug(item)}>{item.name}</option>)}
      </select>
      {context.plan && <p>Plan {context.plan.name}{context.period ? ' · Facturación ' + context.period : ''}</p>}
      {whatsappUrl && <>
        <a className="button primary" href={whatsappUrl}>Solicitar por WhatsApp</a>
        <small>Se abre un mensaje preparado. Tú decides si lo envías.</small>
      </>}
      {!whatsappUrl && !formEnabled && <p>Por ahora no hay un canal de demos disponible.</p>}
    </section>
    {formEnabled && <DemoForm privacyUrl={privacyUrl} product={context.slug} whatsappUrl={whatsappUrl} />}
  </main>;
}
