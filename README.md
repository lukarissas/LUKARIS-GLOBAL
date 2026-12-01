# LUKARIS ONE · Landing comercial

Landing estática en React y Vite con catálogo, precios, páginas de producto, centro legal y contacto comercial por WhatsApp.

## Desarrollo local

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Cloudflare Pages

Importa este repositorio desde **Workers & Pages** con la rama de producción `main`, el directorio raíz del repositorio, el comando `npm run build` y el directorio de salida `dist`.

Las páginas de producto, precios y documentos legales se generan como rutas estáticas. La landing funciona sin variables de entorno ni base de datos. Los precios, el contacto y los textos legales se editan en `src/content.js`. Los documentos legales están marcados como borradores.

Para usar el dominio definitivo, agrégalo al proyecto en **Custom domains**. Mantén la aplicación LK ONE en su propio proyecto de Cloudflare.
