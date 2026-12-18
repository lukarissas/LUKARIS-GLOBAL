import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { defineConfig, createServer } from 'vite';
import { allRoutes, canonicalUrl, getSeo, getStructuredData, sitemapRoutes, siteUrl } from './src/seo.js';

const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

function makeHead(route) {
  const page = getSeo(route);
  const meta = [
    '<title>' + escapeHtml(page.title) + '</title>',
    '<meta name="description" content="' + escapeHtml(page.description) + '">',
    '<meta name="robots" content="' + (page.noindex ? 'noindex,follow' : 'index,follow') + '">',
  ];
  if (page.canonical) {
    meta.push('<link rel="canonical" href="' + escapeHtml(page.canonical) + '">');
    const properties = {
      'og:type': 'website', 'og:site_name': 'Lukaris', 'og:locale': 'es_CO',
      'og:title': page.title, 'og:description': page.description, 'og:url': page.canonical,
      'og:image': siteUrl + '/lk-logo.png', 'og:image:alt': 'Logo de Lukaris',
    };
    for (const [key, value] of Object.entries(properties)) meta.push('<meta property="' + key + '" content="' + escapeHtml(value) + '">');
    meta.push('<meta name="twitter:card" content="summary">', '<meta name="twitter:title" content="' + escapeHtml(page.title) + '">', '<meta name="twitter:description" content="' + escapeHtml(page.description) + '">', '<meta name="twitter:image" content="' + siteUrl + '/lk-logo.png">');
    meta.push('<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': getStructuredData(route) }).replace(/</g, '\\u003c') + '</script>');
  }
  return meta.join('\n');
}

export default defineConfig(({ mode }) => ({
  plugins: [{
    name: 'prerender-seo-pages',
    apply: 'build',
    async closeBundle() {
      const template = await readFile('dist/index.html', 'utf-8');
      const server = await createServer({ configFile: false, mode, appType: 'custom', server: { middlewareMode: true, hmr: false, watch: null } });
      try {
        const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
        for (const route of [...allRoutes, '404']) {
          const pageHtml = template
            .replace(/<title>.*?<\/title>/s, '')
            .replace(/<meta name="description"[^>]*>/, '')
            .replace('</head>', () => makeHead(route) + '\n</head>')
            .replace('<div id="root"></div>', () => '<div id="root" data-prerendered="true">' + render(route) + '</div>');
          const dir = route && route !== '404' ? 'dist/' + route : 'dist';
          await mkdir(dir, { recursive: true });
          await writeFile(dir + (route === '404' ? '/404.html' : '/index.html'), pageHtml);
        }
        await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ' + siteUrl + '/sitemap.xml\n');
        await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + sitemapRoutes.map(route => '  <url><loc>' + canonicalUrl(route) + '</loc></url>').join('\n') + '\n</urlset>\n');
      } finally {
        await server.close();
      }
    },
  }],
}));
