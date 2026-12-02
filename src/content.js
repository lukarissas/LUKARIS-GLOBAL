export const contact = {
  whatsapp: '573027016566', // Número oficial con código de país, solo dígitos.
  privacyEmail: '',
  legalName: '',
};

export const products = [
  { name: 'LK ONE', icon: '◫', type: 'Gestión empresarial', description: 'Organiza clientes, citas, inventario y ventas en un solo lugar.' },
  { name: 'LK POS', icon: '▤', type: 'Punto de venta', description: 'Gestiona ventas y caja con un punto de venta adaptable a tu operación.' },
  { name: 'LK ORDER', icon: '▦', type: 'Pedidos por QR', description: 'Recibe pedidos desde la mesa y envíalos a las estaciones de preparación. Diseñado para restaurantes, bares y plazoletas.' },
  { name: 'LK LOYALTY', icon: '◇', type: 'Fidelización', description: 'Crea recompensas personalizadas y facilita el registro de clientes con QR.' },
  { name: 'LK COMMERCE', icon: '▣', type: 'Comercio electrónico', description: 'Organiza tu catálogo, el inventario y los pedidos de tus canales de venta.' },
];

export const catalog = {
  'lk-one': [
    { name: 'Starter', amount: 40, audience: 'Para equipos que quieren ordenar sus citas y dejar de repartir los datos de clientes entre varias herramientas.', features: ['CRM y ficha de clientes', 'Agenda y catálogo de servicios', 'Gestión de empleados'] },
    { name: 'Professional', amount: 70, audience: 'Para negocios que también necesitan controlar existencias y entender cómo van sus ventas.', features: ['CRM ampliado', 'Control de inventario', 'Registro de ventas y reportes'] },
    { name: 'Enterprise', amount: 120, audience: 'Para empresas con varias sedes y equipos que crecen.', features: ['Gestión multisucursal', 'Usuarios adicionales ilimitados'] },
  ],
  'lk-pos': [
    { name: 'Basic', amount: 20, audience: 'Para comercios que necesitan registrar cada venta y llevar el control diario de caja.', features: ['Ventas y clientes', 'Inventario básico', 'Control de caja'] },
    { name: 'Professional', amount: 40, audience: 'Para equipos que necesitan más detalle sobre sus existencias, proveedores y permisos.', features: ['Inventario avanzado', 'Gestión de proveedores', 'Permisos y reportes'] },
    { name: 'Business', amount: 70, audience: 'Para operaciones que mueven productos y revisan resultados entre sucursales.', features: ['Control multisucursal', 'Transferencias de inventario', 'Reportes consolidados'] },
    { name: 'Enterprise', amount: 130, quote: true, audience: 'Para operaciones que requieren una configuración adaptada a sus procesos.', features: ['Configuración avanzada', 'Integraciones según alcance'] },
  ],
  'lk-order': [
    { name: 'Basic', amount: 15, audience: 'Para locales que quieren recibir los primeros pedidos digitales desde el celular del cliente.', features: ['Menú digital', 'Acceso mediante QR', 'Pedidos desde el móvil'] },
    { name: 'Professional', amount: 30, audience: 'Para restaurantes que quieren identificar la mesa y seguir la preparación del pedido.', features: ['QR por mesa', 'Estados de preparación', 'Panel de cocina'] },
    { name: 'Business', amount: 50, audience: 'Para equipos que coordinan varios menús, locales o áreas de preparación.', features: ['Múltiples menús y sucursales', 'Estaciones de preparación'] },
    { name: 'Enterprise', amount: 100, quote: true, audience: 'Para operaciones con necesidades de capacidad o integración particulares.', features: ['Integraciones según alcance', 'Capacidad según la operación'] },
  ],
  'lk-loyalty': [
    { name: 'Basic', amount: 10, audience: 'Para negocios que quieren empezar a premiar a sus clientes frecuentes.', features: ['Registro mediante QR', 'Acumulación de puntos', 'Recompensas y canjes'] },
    { name: 'Pro', amount: 20, audience: 'Para negocios que quieren dar más motivos para volver y recomendar la marca.', features: ['Niveles y cupones', 'Campañas', 'Programa de referidos'] },
    { name: 'Business', amount: 40, audience: 'Para marcas que quieren coordinar la fidelización de varias sedes.', features: ['Gestión multisucursal', 'Estadísticas avanzadas', 'Automatizaciones'] },
  ],
  'lk-commerce': [
    { name: 'Basic', amount: 20, audience: 'Para comercios que quieren organizar y mostrar su oferta en un catálogo digital.', features: ['Catálogo digital', 'Gestión de productos'] },
    { name: 'Pro', amount: 40, audience: 'Para comercios que también necesitan dar seguimiento a existencias y pedidos.', features: ['Catálogo digital', 'Control de inventario', 'Gestión de pedidos'] },
    { name: 'Business', amount: 80, audience: 'Para negocios que venden por varios canales y necesitan coordinar su operación.', features: ['Gestión de canales de venta', 'Integración con POS según compatibilidad'] },
  ],
};

export const useCases = [
  { title: 'Llena tu agenda con más orden', description: 'Organiza citas, servicios y clientes para que tu equipo sepa qué atender y cuándo.', product: 'lk-one', label: 'Spas, barberías y servicios' },
  { title: 'Del QR de la mesa a cocina', description: 'Permite que el cliente consulte el menú y pida desde su celular. El equipo puede seguir la preparación.', product: 'lk-order', label: 'Restaurantes y bares' },
  { title: 'Lleva las cuentas del día', description: 'Registra ventas, consulta existencias y revisa la caja desde un solo punto de venta.', product: 'lk-pos', label: 'Tiendas y comercios' },
  { title: 'Dales una razón para volver', description: 'Registra clientes por QR y recompensa sus próximas compras con puntos, cupones o beneficios.', product: 'lk-loyalty', label: 'Negocios con clientes frecuentes' },
];

export const productSlug = (product) => product.name.toLowerCase().replaceAll(' ', '-');

export const legal = {
  privacidad: {
    title: 'Privacidad y tratamiento de datos',
    sections: [
      ['Alcance', 'Esta página describe el tratamiento asociado a la landing comercial. Las aplicaciones de Lukaris podrán contar con sus propios avisos y condiciones.'],
      ['Contacto comercial', 'Si contactas a Lukaris por WhatsApp, podrás compartir tu número y los datos que incluyas en el mensaje. La finalidad prevista es responder tu consulta y darle seguimiento. WhatsApp opera con sus propias políticas.'],
      ['Solicitudes de demo', 'Si envías el formulario, Lukaris recibe tu nombre, empresa, correo, producto de interés y autorización de contacto para responder y dar seguimiento a tu solicitud.'],
      ['Solicitudes sobre tus datos', 'La versión definitiva identificará al responsable y el canal para consultar, actualizar, rectificar o solicitar la supresión de tus datos, o revocar una autorización cuando corresponda.'],
    ],
  },
  terminos: {
    title: 'Términos de uso',
    sections: [
      ['Información comercial', 'La landing presenta los productos y planes de Lukaris. La disponibilidad, el alcance de cada servicio, los impuestos aplicables y las condiciones de contratación se comunicarán antes de contratar.'],
      ['Suscripciones', 'La compra de una suscripción se regirá por las condiciones del plan u oferta aceptada. Esta landing permite consultar información comercial y precios.'],
      ['Alcance', 'Estos términos se refieren a la landing comercial. El uso de las aplicaciones y la contratación de servicios tendrán sus propias condiciones.'],
    ],
  },
  cookies: {
    title: 'Política de cookies',
    sections: [
      ['Qué son las cookies', 'Las cookies son pequeños datos que un sitio puede guardar en el navegador. El almacenamiento local es un mecanismo distinto que también permite recordar preferencias del visitante.'],
      ['Uso en esta versión', 'El código de esta landing no instala cookies ni activa herramientas de analítica o publicidad. El selector de facturación mantiene tu elección mientras la página está abierta.'],
      ['Sitios externos', 'Al abrir un enlace externo, el otro sitio puede usar cookies u otras tecnologías según su propia política.'],
      ['Cómo administrarlas', 'Puedes revisar, eliminar o bloquear cookies desde los ajustes de privacidad de tu navegador. El inventario definitivo se verificará cuando se conecte el dominio final y sus servicios.'],
    ],
  },
};
