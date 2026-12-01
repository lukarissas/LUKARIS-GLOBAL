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
    ['Starter', 40, 'CRM, agenda, servicios y gestión de empleados.'],
    ['Professional', 70, 'CRM ampliado, inventario, ventas y reportes.'],
    ['Enterprise', 120, 'Operación multisucursal y usuarios adicionales ilimitados.'],
  ],
  'lk-pos': [
    ['Basic', 20, 'Ventas, clientes, inventario básico y control de caja.'],
    ['Professional', 40, 'Inventario avanzado, proveedores, permisos y reportes.'],
    ['Business', 70, 'Control multisucursal, transferencias de inventario y reportes consolidados.'],
    ['Enterprise', 130, 'Configuración avanzada e integraciones según alcance.', true],
  ],
  'lk-order': [
    ['Basic', 15, 'Menú digital, QR y pedidos desde el móvil.'],
    ['Professional', 30, 'QR por mesa, estados de preparación y panel de cocina.'],
    ['Business', 50, 'Múltiples menús, sucursales y estaciones de preparación.'],
    ['Enterprise', 100, 'Integraciones y capacidad según el alcance de la operación.', true],
  ],
  'lk-loyalty': [
    ['Basic', 10, 'Registro por QR, puntos, recompensas y canjes.'],
    ['Pro', 20, 'Niveles, cupones, campañas y referidos.'],
    ['Business', 40, 'Gestión multisucursal, estadísticas avanzadas y automatizaciones.'],
  ],
  'lk-commerce': [
    ['Basic', 20, 'Catálogo digital y gestión de productos.'],
    ['Pro', 40, 'Catálogo, inventario y gestión de pedidos.'],
    ['Business', 80, 'Canales de venta e integración con POS según compatibilidad.'],
  ],
};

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
