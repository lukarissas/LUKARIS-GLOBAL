import { copyFile, mkdir } from 'node:fs/promises';
import { defineConfig } from 'vite';
import { legal, catalog } from './src/content.js';

export default defineConfig({
  plugins: [{
    name: 'static-routes',
    async closeBundle() {
      const paths = ['demo', 'precios', 'legal', 'proyectos-personalizados', ...Object.keys(legal).map((key) => 'legal/' + key), ...Object.keys(catalog).map((key) => 'productos/' + key)];
      await Promise.all(paths.map(async (path) => {
        await mkdir('dist/' + path, { recursive: true });
        await copyFile('dist/index.html', 'dist/' + path + '/index.html');
      }));
    },
  }],
});
