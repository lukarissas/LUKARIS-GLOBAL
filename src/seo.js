import { catalog, legal, products, productSlug } from './content.js';

export const siteUrl = 'https://lukaris.one';
export const productSeo = {
  'lk-one': {
    heading: 'LK ONE: software de gestión empresarial y agenda',
    title: 'Software de gestión empresarial y agenda | LK ONE',
    description: 'Organiza citas, clientes, empleados, inventario y ventas con LK ONE. Software de gestión para spas, barberías y negocios de servicios.',
  },
  'lk-pos': {
    heading: 'LK POS: sistema de punto de venta e inventario',
    title: 'Sistema POS, caja e inventario | LK POS',
    description: 'Gestiona ventas, caja, existencias y reportes con LK POS. Compara los planes de punto de venta para tiendas y comercios.',
  },
  'lk-order': {
    heading: 'LK ORDER: menú digital y pedidos por QR',
    title: 'Menú digital y pedidos QR para restaurantes | LK ORDER',
    description: 'Recibe pedidos desde el celular de tus clientes con LK ORDER. Menús digitales, QR por mesa y panel de cocina según el plan.',
  },
  'lk-loyalty': {
    heading: 'LK LOYALTY: programa de fidelización por QR',
    title: 'Programa de fidelización y puntos | LK LOYALTY',
    description: 'Crea un programa de puntos, recompensas y canjes con LK LOYALTY. Registra a clientes frecuentes mediante QR y compara los planes.',
  },
};

export const homeHeading = 'Software para gestionar citas, ventas, pedidos y fidelización';
const pages = {
  '': {
    title: 'Lukaris | Software de gestión empresarial para pymes',
    description: 'Gestiona tu negocio con Lukaris: agenda y CRM, punto de venta, menú digital con pedidos por QR y fidelización de clientes. Conoce los planes.',
    label: 'Inicio',
  },
  precios: {
    title: 'Planes y precios de software empresarial | Lukaris',
    description: 'Compara los planes de LK ONE, LK POS, LK ORDER y LK LOYALTY. Consulta funciones, facturación mensual o anual y opciones para tu negocio.',
    label: 'Precios',
  },
  'proyectos-personalizados': {
    title: 'Desarrollo de software y sistemas a medida | Lukaris',
    description: 'Diseñamos contigo sistemas personalizados para ventas, catálogo, inventario, sucursales y reportes. Define los módulos que necesita tu negocio.',
    label: 'Sistemas personalizados',
  },
  soporte: {
    title: 'Soporte y contacto comercial | Lukaris',
    description: 'Contacta a Lukaris por WhatsApp o correo para resolver dudas sobre tu cuenta, contratación, incidencias o soporte de las aplicaciones.',
    label: 'Soporte',
  },
  legal: {
    title: 'Centro legal | Lukaris',
    description: 'Consulta los documentos sobre uso, contratación, tratamiento de datos y cookies del ecosistema Lukaris.',
    label: 'Centro legal',
  },
  ...Object.fromEntries(Object.entries(legal).map(([key, doc]) => [
    'legal/' + key,
    { title: doc.title + ' | Lukaris', description: 'Consulta ' + doc.title.toLowerCase() + ' del ecosistema Lukaris y los canales de atención.', label: doc.title },
  ])),
  ...Object.fromEntries(products.map(product => {
    const slug = productSlug(product);
    return ['productos/' + slug, { ...productSeo[slug], label: product.name }];
  })),
};

export const allRoutes = Object.keys(pages);
export const sitemapRoutes = ['', 'precios', 'proyectos-personalizados', 'soporte', ...Object.keys(catalog).map(slug => 'productos/' + slug)];
export const normalizeRoute = path => path.replace(/^\/+|\/+$/g, '');
export const canonicalUrl = path => siteUrl + '/' + (path ? path + '/' : '');
export function getSeo(path) {
  const route = normalizeRoute(path);
  const page = Object.hasOwn(pages, route) ? pages[route] : null;
  return page ? { ...page, canonical: canonicalUrl(route) } : {
    title: 'Página no encontrada | Lukaris', description: 'Encuentra nuestros productos y soluciones empresariales desde la página de inicio.', label: 'Página no encontrada', noindex: true,
  };
}
export function getStructuredData(path) {
  const route = normalizeRoute(path);
  const page = getSeo(route);
  if (page.noindex) return [];
  const organization = { '@type': 'Organization', '@id': siteUrl + '/#organization', name: 'Lukaris', url: siteUrl + '/', logo: siteUrl + '/lk-logo.png' };
  const website = { '@type': 'WebSite', '@id': siteUrl + '/#website', url: siteUrl + '/', name: 'Lukaris', inLanguage: 'es', publisher: { '@id': organization['@id'] } };
  if (!route) return [organization, website];
  const webPage = { '@type': 'WebPage', '@id': page.canonical + '#webpage', url: page.canonical, name: page.title, description: page.description, inLanguage: 'es', isPartOf: { '@id': website['@id'] }, publisher: { '@id': organization['@id'] } };
  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: siteUrl + '/' }];
  if (route.startsWith('legal/')) crumbs.push({ '@type': 'ListItem', position: 2, name: 'Centro legal', item: canonicalUrl('legal') });
  crumbs.push({ '@type': 'ListItem', position: crumbs.length + 1, name: page.label, item: page.canonical });
  return [organization, website, webPage, { '@type': 'BreadcrumbList', itemListElement: crumbs }];
}
