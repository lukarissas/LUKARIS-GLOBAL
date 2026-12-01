# Privacidad y seguridad de Lukaris

## Landing y solicitudes de demo

La política debe identificar al responsable, su domicilio y canales de atención, los datos y finalidades reales, el procedimiento para ejercer derechos, la vigencia y los criterios de conservación. Confirmar los datos de la entidad y el canal antes de cerrar el borrador. Referencia: [SIC sobre políticas de tratamiento](https://sedeelectronica.sic.gov.co/publicaciones/boletin-juridico/concepto/politicas-de-tratamiento-de-datos-personales).

El formulario de demo solicita autorización sin marcar por defecto. Debe identificarse la finalidad antes del envío, vincular la política vigente y conservar evidencia de la autorización junto con su fecha y versión de aviso. Si se ofrece marketing, pedir autorización opcional separada. Mantener la captación desactivada hasta disponer del proyecto y completar la prueba de acceso y guardado.

Inventariar tecnologías por dominio. Si se activa analítica, marketing o contenido externo opcional, cargar cada integración solo después de su autorización, ofrecer aceptar, rechazar y configurar por finalidad, y permitir cambiar preferencias desde el pie de página. Actualizar el inventario con proveedor, finalidad y duración. La versión estática actual no incorpora rastreadores de publicidad o analítica propios.

## Aplicaciones y comercios

En LK ONE, POS, ORDER, LOYALTY y COMMERCE, identificar para cada flujo quién determina el uso de los datos y quién los trata por cuenta del negocio. Documentar acceso por empresa, finalidad y retención para cuentas, clientes, empleados, reservas, pedidos y fidelización. Confirmar con el comercio la identidad del vendedor y las reglas aplicables antes de habilitar compras. Mostrar términos y condiciones de cancelación, devolución y reembolso antes de contratar o pagar. Revisar por país y tipo de operación cuándo corresponden retracto y reversión.

Para pagos, integrar una pasarela mediante sus mecanismos de pago alojado o tokenización. Verificar las notificaciones de pago en servidor y no guardar datos completos de tarjeta en Lukaris.

## Controles técnicos

- Guardar secretos de producción en el servidor o gestor de secretos de la plataforma, separados de staging. Versionar solo plantillas sin valores sensibles. Guardar localmente archivos de entorno excluidos por Git.
- Tratar toda variable `VITE_*` como pública. Las claves secretas de Supabase, credenciales de pagos y firmas de webhooks son solo de servidor.
- Revisar antes de desplegar que las tablas expuestas y el almacenamiento tengan permisos mínimos y aislamiento por empresa. Verificar con cuentas separadas que lectura, escritura y exportaciones respeten ese aislamiento.
- Aplicar límites a endpoints públicos y de autenticación, evitar datos personales o secretos en registros y comprobar la restauración de respaldos con acceso restringido.
- Ante una exposición confirmada, revocar o rotar la clave afectada y revisar registros e impacto. Excluir un archivo en Git no elimina copias ya publicadas.

Referencia técnica: [Vite sobre variables de entorno](https://vite.dev/guide/env-and-mode).
