export const contact = {
  whatsapp: '573027016566', // Número oficial con código de país, solo dígitos.
};

export const products = [
  {
    name: 'LK ONE', type: 'Gestión empresarial',
    description: 'Gestiona clientes, citas, servicios, inventario y ventas desde un espacio de trabajo compartido.',
    detail: 'Pensado para negocios de servicios que necesitan coordinar agenda y equipo. Consulta el historial de tus clientes, organiza la atención y revisa los resultados del negocio desde la misma herramienta.',
  },
  {
    name: 'LK POS', type: 'Punto de venta',
    description: 'Registra ventas, consulta existencias y supervisa la caja durante toda la jornada.',
    detail: 'Ayuda a comercios y equipos de atención a registrar lo que venden y hacer seguimiento al inventario y a los movimientos de caja. Elige el plan según el nivel de control y la cantidad de sedes que necesitas gestionar.',
  },
  {
    name: 'LK ORDER', type: 'Pedidos por QR',
    description: 'Conecta el menú del cliente con el equipo que recibe y prepara los pedidos.',
    detail: 'El cliente abre el menú desde el celular con un QR y el equipo recibe el pedido. Según el plan, puedes identificar la mesa, seguir el estado de preparación o dirigir pedidos a distintas estaciones. Diseñado para restaurantes, bares y plazoletas.',
  },
  {
    name: 'LK LOYALTY', type: 'Fidelización',
    description: 'Invita a tus clientes a registrarse por QR y volver para canjear recompensas.',
    detail: 'Empieza con puntos y beneficios ligados a compras. Según el plan, añade cupones, campañas y referidos o coordina el programa de fidelización de varias sedes.',
  },
  {
    name: 'LK COMMERCE', type: 'Comercio electrónico',
    description: 'Organiza tu catálogo de productos y da seguimiento a existencias y pedidos.',
    detail: 'Pensado para comercios que quieren ordenar su oferta digital. Puedes empezar con el catálogo y ampliar la operación a inventario, pedidos o canales adicionales según el plan y la compatibilidad de las integraciones.',
  },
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
      ['A quién aplica', 'Esta política cubre las visitas a la landing y las solicitudes comerciales. Las aplicaciones de Lukaris pueden tener avisos específicos para el tratamiento asociado a su uso.'],
      ['Qué datos se usan y para qué', 'Si envías el formulario de demostración, se usan tu nombre, empresa, correo y producto de interés para responder y dar seguimiento a tu solicitud. Si nos escribes por WhatsApp, el canal comparte tu número y el contenido que decidas enviar. Evita compartir credenciales, datos sensibles o información de terceros.'],
      ['Autorización', 'Cuando el formulario está disponible, se solicita autorización expresa antes de enviarlo. La autorización cubre la respuesta y el seguimiento de esa solicitud comercial.'],
      ['Servicios que intervienen', 'Cloudflare sirve el sitio. Cuando se habilita el formulario, Supabase almacena sus solicitudes. WhatsApp se abre como servicio externo y aplica sus propias condiciones y política de privacidad.'],
      ['Conservación y acceso', 'La información de contacto se conserva durante el tiempo necesario para gestionar la solicitud y atender obligaciones aplicables. Las solicitudes del formulario se gestionan con acceso restringido.'],
      ['Tus derechos', 'Puedes conocer, actualizar y rectificar tus datos, consultar su uso, solicitar prueba de la autorización y, cuando proceda, revocarla o pedir la supresión. También puedes presentar una queja ante la Superintendencia de Industria y Comercio tras agotar el trámite correspondiente ante el responsable.'],
      ['Consultas y reclamos', 'Al contactar al responsable, indica si quieres consultar, corregir o suprimir tus datos y proporciona información suficiente para localizar tu solicitud. El responsable podrá verificar tu identidad para atenderla. Se aplican los términos y procedimientos de la Ley 1581 de 2012.'],
    ],
  },
  terminos: {
    title: 'Términos de uso',
    sections: [
      ['Objeto del sitio', 'La landing presenta los productos, planes y servicios de Lukaris y permite solicitar información, demostraciones y propuestas de desarrollo.'],
      ['Planes y contratación', 'Los importes publicados se expresan en USD. Antes de contratar, la propuesta o el proceso de compra debe indicar el alcance, precio total, impuestos aplicables, facturación, renovación, cancelación y soporte. Consultar un plan por WhatsApp no realiza un cobro.'],
      ['Proyectos a medida', 'Las entregas, integraciones, licencias, titularidad de materiales, soporte y criterios de aceptación se definen en la propuesta comercial y el contrato aplicable.'],
      ['Uso del sitio', 'Usa los formularios y canales de contacto para solicitudes legítimas. Los nombres, marcas y materiales de terceros corresponden a sus titulares.'],
      ['Enlaces externos', 'La app y los servicios externos pueden aplicar términos y políticas propios. Revisa sus condiciones antes de crear una cuenta o compartir información.'],
    ],
  },
  cookies: {
    title: 'Cookies y tecnologías del navegador',
    sections: [
      ['Preferencias de la landing', 'El catálogo, la selección de facturación y el configurador conservan sus opciones en memoria mientras la página está abierta. El código de esta landing no activa analítica publicitaria ni guarda tus elecciones en cookies.'],
      ['Plataforma y enlaces', 'El proveedor de infraestructura puede emplear tecnologías necesarias para seguridad o entrega del sitio según la configuración del dominio. Al abrir WhatsApp o LK ONE se aplican las políticas de ese servicio.'],
      ['Control del navegador', 'Puedes revisar y gestionar cookies y otros datos en la configuración de privacidad de tu navegador.'],
    ],
  },
};
