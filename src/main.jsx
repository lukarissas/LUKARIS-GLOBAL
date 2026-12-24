import ThemeSelector from './theme/EcosystemTheme.jsx';
import React, { useEffect, useRef, useState } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { catalog, contact, legal, products, productSlug, useCases } from './content';
import { planDisplayOrder, isRecommended, planPrice } from './pricing.mjs';
import '@fontsource-variable/instrument-sans';
import './styles.css';
import './visual-system.css';
import DemoForm from './DemoForm';
import ServiceImage from './ServiceImage';
import { CustomOffer, CustomProject, SolutionFinder } from './Solutions';
import { getSeo, homeHeading, normalizeRoute, productSeo } from './seo.js';

const documentLinks = Object.entries(legal);
const base = import.meta.env.BASE_URL;
const productLink = (product) => base + 'productos/' + productSlug(product) + '/';
const legalLink = (key) => base + 'legal/' + key + '/';
const supportLink = base + 'soporte/';
const appLink = 'https://one.lukaris.one/?portal=1';
const whatsappLink = (message) => /^\d{8,15}$/.test(contact.whatsapp)
  ? 'https://wa.me/' + contact.whatsapp + '?text=' + encodeURIComponent(message)
  : '';
const demoLink = whatsappLink('Hola, me gustaría solicitar una demostración de Lukaris.') || base + '#contacto';

const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL?.trim() || contact.email;
const supportWhatsApp = whatsappLink('Hola, necesito soporte de Lukaris.');
const supportNumber = contact.whatsappLabel;

const responsible = {
  'Nombre legal o razón social': import.meta.env.VITE_LEGAL_NAME?.trim(),
  NIT: import.meta.env.VITE_LEGAL_TAX_ID?.trim(),
  Domicilio: import.meta.env.VITE_LEGAL_CITY?.trim(),
  'Dirección de notificación': import.meta.env.VITE_LEGAL_ADDRESS?.trim(),
  'Correo para consultas y reclamos': import.meta.env.VITE_PRIVACY_EMAIL?.trim(),
  'Teléfono del responsable': import.meta.env.VITE_LEGAL_PHONE?.trim() || supportNumber,
  'Área responsable': import.meta.env.VITE_PRIVACY_TEAM?.trim(),
  'Vigencia de la política': import.meta.env.VITE_PRIVACY_EFFECTIVE_DATE?.trim(),
};
const legalReady = Object.values(responsible).every(Boolean);

function Brand() {
  return <a href={base} className="brand" aria-label="Lukaris, inicio"><span className="mark"><img src={base + 'lk-logo.png'} alt="" width="42" height="42" /></span><span>Lukaris</span></a>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  function closeOnEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  return <header className="header" onKeyDown={closeOnEscape}><div className="wrap header-row">
    <Brand />
    <button className="mobile-nav-toggle button secondary" type="button" ref={menuButton}
      aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>Menú</button>
    <nav id="primary-navigation" aria-label="Principal" className={menuOpen ? 'is-open' : ''}>
      <details className="product-menu">
        <summary>Productos</summary>
        <ul>{products.map((product) => <li key={product.name}><a href={productLink(product)}>{product.name}<small>{product.type}</small></a></li>)}</ul>
      </details>
      <a href={base + 'precios/'}>Precios</a>
      <a href={base + 'proyectos-personalizados/'}>A medida</a>
      <a href={base + '#contacto'} onClick={() => setMenuOpen(false)}>Contacto</a>
      <a href={supportLink}>Soporte</a>
    </nav>
    <ThemeSelector />
    <a className="button secondary app-access" href={appLink}>Entrar a mis aplicaciones</a>
  </div></header>;
}

function Footer() {
  return <footer className="wrap footer"><Brand /><nav aria-label="Documentos legales">
    <a href={supportLink}>Soporte</a>
    {documentLinks.map(([key, doc]) => <a href={legalLink(key)} key={key}>{doc.title}</a>)}
  </nav></footer>;
}

function ProductPreview() {
  return <div className="preview" aria-label="Vista ilustrativa de LK ONE">
    <div className="preview-top"><span>LK ONE</span><span>Vista ilustrativa</span></div>
    <div className="preview-body">
      <div className="preview-nav"><span>● Resumen</span><span>Agenda</span><span>Clientes</span><span>Ventas</span></div>
      <div className="preview-main"><strong>Resumen del negocio</strong>
        <div className="preview-metrics"><div><small>Citas</small><b>24</b></div><div><small>Ventas</small><b>18</b></div><div><small>Clientes</small><b>42</b></div></div>
        <div className="preview-chart"><small>Actividad semanal</small><div className="bars" aria-hidden="true">{[32, 48, 39, 70, 58, 88, 75].map((height) => <i key={height} style={{height: height + '%'}} />)}</div></div>
      </div>
    </div>
  </div>;
}

const formatMoney = new Intl.NumberFormat('es', {maximumFractionDigits: 2});
const formatPesos = new Intl.NumberFormat('es-CO', {maximumFractionDigits: 0});
const configuredCopRate = Number(import.meta.env.VITE_COP_PER_USD);
const copRate = Number.isFinite(configuredCopRate) && configuredCopRate > 0 ? configuredCopRate : null;
const planGuidance = {
  'lk-one': 'Elige LK ONE si necesitas coordinar citas, clientes y equipo. Para una operación centrada en vender y cuadrar caja, mira LK POS.',
  'lk-pos': 'Usa LK POS para registrar ventas y controlar caja. Si recibes pedidos por QR, consulta también por LK ORDER.',
  'lk-order': 'Usa LK ORDER para llevar pedidos del menú QR a preparación. Consulta por LK POS si también necesitas controlar caja.',
  'lk-loyalty': 'Añade LK LOYALTY si quieres premiar las compras repetidas con puntos y recompensas. Consulta la compatibilidad con tu caja al elegir el plan.',
};

function Rail({ children, label, variant }) {
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  useEffect(() => {
    const rail = track.current;
    function measure() {
      setEdges({
        start: rail.scrollLeft < 2,
        end: rail.scrollWidth - rail.clientWidth - rail.scrollLeft < 2,
      });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    rail.addEventListener('scroll', measure, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      rail.removeEventListener('scroll', measure);
    };
  }, []);
  function move(direction) {
    const firstCard = track.current.firstElementChild;
    if (!firstCard) return;
    const step = firstCard.getBoundingClientRect().width + 14;
    track.current.scrollBy({ left: direction * step });
  }

  return <div className="rail">
    <div className="rail-tools" hidden={edges.start && edges.end}>
      <button type="button" disabled={edges.start} onClick={() => move(-1)} aria-label={'Anterior · ' + label}>‹</button>
      <button type="button" disabled={edges.end} onClick={() => move(1)} aria-label={'Siguiente · ' + label}>›</button>
    </div>
    <div ref={track} className={'rail-track ' + variant} role="region" aria-label={label} tabIndex={0}>
      {children}
    </div>
  </div>;
}

function Pricing({ product }) {
  const [annual, setAnnual] = useState(false);
  const [selection, setSelection] = useState(products[0]);
  useEffect(() => {
    function updateSelection() {
      const item = products.find((entry) => '#' + productSlug(entry) === window.location.hash);
      setSelection(item ?? products[0]);
    }
    updateSelection();
    window.addEventListener('hashchange', updateSelection);
    return () => window.removeEventListener('hashchange', updateSelection);
  }, []);
  const item = product ?? selection;
  const slug = productSlug(item);
  const plans = planDisplayOrder(catalog[slug]);
  const hasTrial = slug === 'lk-one' || slug === 'lk-order';
  const trialLink = whatsappLink('Hola, quiero solicitar una prueba de 7 días de ' + item.name + '.');
  return <section id="precios" className="wrap section">
    <div className="section-head">
      <div><p className="eyebrow">Facturación en USD</p>{product ? <h2>Planes y precios</h2> : <h1>Planes y precios de Lukaris</h1>}<p className="pricing-note">Compara qué incluye cada plan y consulta el alcance para tu negocio.</p></div>
      <div className="billing" role="group" aria-label="Periodo de facturación">
        <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>Mensual</button>
        <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>Anual · −10 %</button>
      </div>
    </div>
    {!product && <div className="price-picker">
      <label htmlFor="price-product">Producto</label>
      <select id="price-product" value={productSlug(item)} onChange={(event) => {
        window.location.hash = event.target.value;
      }}>
        {products.map((entry) => <option value={productSlug(entry)} key={entry.name}>{entry.name}</option>)}
      </select>
      <a href={productLink(item)}>Conocer {item.name}</a>
    </div>}
    {planGuidance[slug] && <p className="pricing-note">{planGuidance[slug]}</p>}
    {copRate && <p className="pricing-note">Equivalencias en pesos colombianos orientativas. La facturación se muestra en USD.</p>}
    {hasTrial && trialLink && <div className="actions">
      <a className="button primary" href={trialLink}>Solicitar prueba de 7 días</a>
      <p className="pricing-note">Te atendemos por WhatsApp para coordinar la activación.</p>
    </div>}
    <div aria-live="polite" className="price-group">
      <div className={'lk-pricing-grid lk-pricing-grid--' + plans.length} key={slug} aria-label={'Planes de ' + item.name}>
        {plans.map(plan => {
          const { name, audience, features, quote } = plan;
          const recommended = isRecommended(plan);
          const price = planPrice(plan, annual);
          return <article className={'card plan lk-plan-card' + (recommended ? ' lk-plan-recommended' : '')} key={name}>
            <div className="lk-plan-heading">
              <h3>{name}</h3>
              {recommended && <span className="lk-plan-label">Recomendado</span>}
            </div>
            <p className="price">{price.total === null ? 'A cotizar' : (quote ? 'Desde ' : '') + 'US$ ' + formatMoney.format(price.total)}</p>
            <p className="period">{annual ? (quote ? 'Cotización anual' : 'Por año · pago anual') : 'Por mes'}</p>
            {copRate && price.total !== null && <p className="plan-equivalent">
              {quote ? 'Desde ' : ''}COP {formatPesos.format(price.total * copRate)} aprox.
            </p>}
            {annual && !quote && <p className="plan-equivalent">Equivale a US$ {formatMoney.format(price.monthly)} al mes</p>}
            {price.daily !== null && <p className="lk-plan-daily">{quote ? 'Desde ' : 'Equivale a '}US$ {formatMoney.format(price.daily)} al día aprox.</p>}
            <p className="plan-audience">{audience}</p>
            <ul className="plan-features" aria-label={'Incluye ' + name}>
              {features.map(feature => <li key={feature}>{feature}</li>)}
            </ul>
            <a className={'button ' + (recommended ? 'primary' : 'secondary')} href={whatsappLink(
              'Hola, quisiera información sobre ' + item.name + ', plan ' + name + ', con facturación ' + (annual ? 'anual' : 'mensual') + '.'
            ) || base + '#contacto'}>Consultar {name}</a>
          </article>;
        })}
      </div>
      <p className="pricing-note lk-pricing-disclaimer">El equivalente diario es orientativo: se calcula con 30 días para el plan mensual o 365 para el anual. No implica cobro diario. El precio y la periodicidad aplicables son los que se muestran arriba.</p>
    </div>
    {!product && <CustomOffer base={base} />}
  </section>;
}

function ProductPage({ product }) {
  return <main id="contenido">
    <section className="wrap product-intro service-intro">
      <div>
        <p className="eyebrow">{product.type}</p>
        <h1>{productSeo[productSlug(product)].heading}</h1>
        <p className="intro">{product.description}</p>
        <p className="service-detail">{product.detail}</p>
        <a className="button primary" href="#precios">Ver planes de {product.name}</a>
      </div>
      <ServiceImage service={productSlug(product)} />
    </section>
    <Pricing product={product} />
    <section className="wrap section"><a href={base + 'precios/'}>Comparar precios del ecosistema</a></section>
  </main>;
}

function Landing() {
  return <main id="contenido">
    <section className="hero wrap">
      <div><p className="eyebrow">Tecnología y soluciones empresariales</p>
        <h1>{homeHeading}</h1>
        <p className="intro">Elige las herramientas de Lukaris que necesita tu negocio, desde la agenda de un spa hasta los pedidos por QR de un restaurante.</p>
        <div className="actions"><a className="button primary" href="#selector">Encuentra tu solución</a><a className="button secondary" href={base + 'precios/'}>Ver planes</a></div>
      </div>
      <div className="hero-visual"><div className="hero-frame" aria-hidden="true" /><ProductPreview /></div>
    </section>
    <section className="wrap section" aria-labelledby="use-cases-heading">
      <h2 id="use-cases-heading">¿Qué quieres mejorar primero?</h2>
      <div className="use-cases">
        {useCases.map((entry) => {
          const product = products.find((item) => productSlug(item) === entry.product);
          return <article className="card use-case" key={entry.product}>
            <p className="eyebrow">{entry.label}</p>
            <h3>{entry.title}</h3>
            <p>{entry.description}</p>
            <a href={productLink(product)}>Explorar {product.name} <span aria-hidden="true">→</span></a>
          </article>;
        })}
      </div>
    </section>
    <SolutionFinder base={base} />
    <section id="informacion" className="wrap section">
      <span id="soluciones" />
      <p className="eyebrow">El ecosistema Lukaris</p><h2>Soluciones para tu operación</h2>
      <Rail variant="product-grid" label="Productos Lukaris">{products.map((product) => <article className="card product" key={product.name}>
        <div className="product-copy">
          <h3>{product.name}</h3><span className="product-type">{product.type}</span><p>{product.description}</p>
        </div>
        <ServiceImage service={productSlug(product)} />
        <a className="button secondary" href={productLink(product)}>Conocer {product.name}</a>
      </article>)}</Rail>
    </section>
    <section className="wrap section"><CustomOffer base={base} /></section>
    <section id="contacto" className="wrap section">
      <div className="contact">
        <div><p className="eyebrow">Contacto comercial</p><h2>Hablemos de tu negocio</h2><p>Consulta sobre planes, demostraciones o soluciones para tu operación.</p></div>
        {demoLink.startsWith('https://wa.me/') ? <a className="button primary" href={demoLink}>Solicitar demo por WhatsApp</a> : <p className="contact-status">WhatsApp comercial pendiente de publicación.</p>}
      </div>
      {legalReady && import.meta.env.VITE_ENABLE_DEMO_FORM === 'true' && <DemoForm privacyUrl={legalLink('aviso')} />}
    </section>
  </main>;
}

function Support() {
  return <main id="contenido" className="wrap support-page">
    <h1>Soporte Lukaris</h1>
    <p>Escríbenos para recibir ayuda con tu cuenta, reportar un problema, consultar una contratación o presentar una petición, queja o reclamo.</p>
    <section className="card support-card" aria-labelledby="support-channels">
      <h2 id="support-channels">Canales de atención</h2>
      <div className="actions">
        <a className="button primary" href={supportWhatsApp}>WhatsApp {supportNumber}</a>
        {supportEmail && <a className="button secondary" href={'mailto:' + supportEmail}>{supportEmail}</a>}
      </div>
      <p>Menciona el producto, el correo asociado a tu cuenta y qué ocurrió. Si se trata de un cobro, agrega la fecha y referencia. Evita enviar contraseñas, códigos de acceso o datos de tarjetas.</p>
    </section>
    <p><a href={base + 'legal/'}>Centro legal</a> · <a href="https://www.sic.gov.co/">Superintendencia de Industria y Comercio</a></p>
  </main>;
}

function Legal({ legalKey }) {
  const doc = legalKey ? Object.hasOwn(legal, legalKey) && legal[legalKey] : null;
  const title = doc ? doc.title : legalKey ? 'Documento no encontrado' : 'Centro legal';
  return <main id="contenido" className="wrap legal">
    <nav className="legal-nav" aria-label="Centro legal">
      <a aria-current={!legalKey ? 'page' : undefined} href={base + 'legal/'}>Centro legal</a>
      <a href={supportLink}>Soporte</a>
      {documentLinks.map(([key, item]) => <a href={legalLink(key)} aria-current={key === legalKey ? 'page' : undefined} key={key}>{item.title}</a>)}
    </nav>
    <article><h1>{title}</h1>
      {doc ? <>
        {!legalReady && legalKey !== 'cookies' && <p className="draft">Identificación legal y vigencia pendientes de completar. El canal de atención disponible está en <a href={supportLink}>Soporte</a>.</p>}
        {doc.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
        {legalKey !== 'cookies' && <section>
          <h2>Identificación y canales de atención</h2>
          <p>Lukaris Outsourcing es el nombre comercial del proyecto.</p>
          <dl>{Object.entries(responsible).filter(([, value]) => value).map(([label, value]) => <React.Fragment key={label}>
            <dt>{label}</dt><dd>{label.startsWith('Correo') ? <a href={'mailto:' + value}>{value}</a> : value}</dd>
          </React.Fragment>)}</dl>
          <p><a href={supportLink}>Abrir canales de atención</a></p>
        </section>}
        {legalKey === 'aviso' && <p><a href={legalLink('privacidad')}>Leer la política de tratamiento de datos</a></p>}
        {doc.sources && <section><h2>Fuentes oficiales</h2><ul>{doc.sources.map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}</ul></section>}
      </> : <><p>Consulta los documentos sobre el uso de la plataforma, la contratación y el tratamiento de datos.</p>
        <ul className="legal-index">{documentLinks.map(([key, item]) => <li key={key}><a href={legalLink(key)}>{item.title}</a></li>)}</ul></>}
    </article>
  </main>;
}

function NotFound() {
  return <main id="contenido" className="wrap section"><h1>Página no encontrada</h1><p>Encuentra nuestros productos y soluciones empresariales desde la página de inicio.</p><a className="button primary" href={base}>Volver al inicio</a></main>;
}

export function App({ route = '' }) {
  const path = normalizeRoute(route);
  const legalKey = path.startsWith('legal/') ? path.slice(6) : '';
  const activeProduct = products.find(product => path === 'productos/' + productSlug(product));
  return <>
    <a className="skip" href="#contenido">Saltar al contenido</a><Header />
    {getSeo(path).noindex ? <NotFound /> : path === 'soporte' ? <Support /> : path === 'legal' || path.startsWith('legal/') ? <Legal legalKey={legalKey} /> : path === 'proyectos-personalizados' ? <CustomProject base={base} whatsappLink={whatsappLink} /> : activeProduct ? <ProductPage product={activeProduct} /> : path === 'precios' ? <main id="contenido"><Pricing /></main> : <Landing />}
    <Footer />
  </>;
}

if (!import.meta.env.SSR) {
  const route = normalizeRoute(window.location.pathname.slice(base.length));
  document.title = getSeo(route).title;
  const root = document.getElementById('root');
  const app = <App route={route} />;
  if (root.dataset.prerendered === 'true' && !getSeo(route).noindex) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
