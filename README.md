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

## Wompi Sandbox

En un entorno de preview configura `WOMPI_SANDBOX_ENABLED=true`,
`WOMPI_PUBLIC_KEY` (llave `pub_test_`), `WOMPI_INTEGRITY_SECRET`
(secreto `test_integrity_`, como secreto del servidor) y
`WOMPI_COP_PER_USD` (tasa de prueba en pesos por dólar).
Abre `/precios/`, elige un plan con precio fijo y prueba el checkout.
El piloto usa importes fijos en COP en el servidor. El pago anual equivale a doce mensualidades con un 10 % de descuento. El total aparece antes de abrir el widget de Wompi.
El estado verificado aparece en la tarjeta del plan tras completar el pago.

Este piloto registra el resultado únicamente en Wompi Sandbox. La activación
de planes en Lukaris, los webhooks persistentes y la renovación automática
requieren la integración con el sistema de suscripciones.
