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

Las páginas de producto, precios y documentos legales se prerenderizan como HTML completo desde React y se hidratan en el navegador. Cada ruta tiene metadatos propios, URL canónica y datos estructurados; el build genera sitemap.xml, robots.txt y 404.html. La landing funciona sin variables de entorno ni base de datos. Los precios, el contacto y los textos legales se editan en `src/content.js`. Los documentos legales están marcados como borradores.

Para usar el dominio definitivo, agrégalo al proyecto en **Custom domains**. Mantén la aplicación LK ONE en su propio proyecto de Cloudflare.

## Solicitudes de demo y Supabase

1. Crea un proyecto de Supabase dedicado y aplica la migración en `supabase/migrations/`.
2. En el proyecto de Cloudflare Pages configura `SUPABASE_URL` y el secreto de servidor `SUPABASE_SECRET_KEY`. Usa una clave de tipo `sb_secret_`. Nunca la publiques con prefijo `VITE_` ni la subas a GitHub.
3. Completa las variables públicas de identificación del responsable indicadas más abajo y revisa el aviso legal.
4. Configura `VITE_ENABLE_DEMO_FORM=true` y despliega. Cloudflare ejecuta `functions/api/demo.js`; la compilación estática por sí sola no procesa solicitudes.
5. Envía una solicitud de prueba y verifica su registro en `public.landing_leads` desde el panel de Supabase. Los roles del navegador no tienen acceso a la tabla. Las consultas comerciales se revisan en Supabase.

## Identificación pública del responsable

Para mostrar la identificación completa y habilitar el formulario, configura los datos de la entidad que responde por la landing. Estas variables son públicas. El endpoint y los secretos de servidor se configuran según la sección de solicitudes de demo.

- `VITE_LEGAL_NAME`, `VITE_LEGAL_TAX_ID`, `VITE_LEGAL_CITY`, `VITE_LEGAL_ADDRESS` y `VITE_LEGAL_PHONE`.
- `VITE_PRIVACY_EMAIL`, `VITE_PRIVACY_TEAM` y `VITE_PRIVACY_EFFECTIVE_DATE`.

Revisa los textos legales, la vigencia y la conservación de datos con la entidad antes de habilitar la captura. La vista de sistemas personalizados prepara un mensaje para que el visitante decida enviarlo por WhatsApp.

## Worker existente: lukaris-landing

Desde la versión actual de `main`, ejecuta:

```sh
npm ci
npm run build
npx wrangler deploy --config wrangler.landing.jsonc
```

Comprueba que Wrangler esté conectado a la cuenta propietaria de `lukaris-landing`. El archivo de configuración define el Worker y sus archivos estáticos; revisa en Cloudflare que el dominio personalizado del Worker siga asignado a `www.lukaris.one`.

La landing funciona con WhatsApp y sin base comercial. Para activar el formulario en Workers, prepara la tabla de leads en un Supabase dedicado, configura `SUPABASE_URL` y el secreto `SUPABASE_SECRET_KEY` en el Worker, y habilita `LANDING_DEMO_ENABLED=true` en el entorno del servidor. Compila primero con las variables públicas legales y `VITE_ENABLE_DEMO_FORM=true`. Verifica el envío de una solicitud de prueba y su registro antes de anunciar el formulario.

## SEO y verificación

```sh
npm run build
node --test tests/seo.test.mjs
```

El dominio canónico sigue la redirección permanente vigente desde www: https://lukaris.one/. El sitemap contiene las páginas comerciales públicas; no incluye portales de acceso, datos de clientes ni LK COMMERCE. No se han creado reseñas ni puntuaciones inventadas. Tras desplegar, verifica https://lukaris.one/robots.txt y https://lukaris.one/sitemap.xml, así como las rutas de producto y el estado 404 de una ruta inexistente. Añade el dominio en Google Search Console y envía el sitemap cuando la propiedad esté verificada.
