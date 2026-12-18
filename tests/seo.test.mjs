import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { allRoutes, canonicalUrl, getSeo, sitemapRoutes, siteUrl } from '../src/seo.js';

const htmlFor = route => readFile('dist/' + (route ? route + '/' : '') + 'index.html', 'utf8');
test('Every public route has unique metadata and real prerendered React content', async () => {
  const seen = new Set();
  for (const route of allRoutes) {
    const html = await htmlFor(route);
    const seo = getSeo(route);
    assert.ok(html.includes('<title>' + seo.title + '</title>'), route);
    assert.ok(!seen.has(seo.title), route);
    seen.add(seo.title);
    assert.ok(html.includes('rel="canonical" href="' + canonicalUrl(route) + '"'), route);
    assert.equal((html.match(/<meta name="description"/g) || []).length, 1, route);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, route);
    assert.ok(html.includes('data-prerendered="true"'), route);
    assert.ok(html.includes('id="contenido"'), route);
    const json = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s);
    assert.ok(json, route);
    assert.equal(JSON.parse(json[1])['@context'], 'https://schema.org');
    assert.ok(html.includes('og:url" content="' + canonicalUrl(route) + '"'));
  }
});
test('Valid sitemap contains only selected canonical public marketing routes', async () => {
  const xml = await readFile('dist/sitemap.xml', 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(urls, sitemapRoutes.map(canonicalUrl));
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  for (const route of sitemapRoutes) await htmlFor(route);
  const robots = await readFile('dist/robots.txt', 'utf8');
  assert.ok(robots.includes('Sitemap: ' + siteUrl + '/sitemap.xml'));
  assert.ok(!robots.includes('<html'));
  assert.ok(!xml.includes('<html'));
});
test('Missing page is a real 404 asset and excluded from indexing', async () => {
  const html = await readFile('dist/404.html', 'utf8');
  assert.ok(html.includes('name="robots" content="noindex,follow"'));
  assert.ok(html.includes('Página no encontrada'));
  assert.ok(!html.includes('rel="canonical"'));
});
