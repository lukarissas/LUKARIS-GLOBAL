import { copyFile, mkdir } from 'node:fs/promises';
import { defineConfig } from 'vite';
import { legal, catalog } from './src/content.js';

export default defineConfig({
  plugins: [{
    name: 'legal-pages',
    async closeBundle() {
      const paths = ['precios', 'legal', 'soporte', 'proyectos-personalizados', ...Object.keys(legal).map((key) => 'legal/' + key), ...Object.keys(catalog).map((key) => 'productos/' + key)];
      await Promise.all(paths.map(async (path) => {
        await mkdir('dist/' + path, { recursive: true });
        await copyFile('dist/index.html', 'dist/' + path + '/index.html');
      }));
    },
  }],
});
