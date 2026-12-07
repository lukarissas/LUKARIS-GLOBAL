export const demoConsentText = 'Autorizo el tratamiento de mi nombre, empresa, correo y producto de interés para responder y hacer seguimiento a esta solicitud.';

export const contact = {
  whatsapp: '573027016566',
  whatsappLabel: '+57 302 701 6566',
  email: 'Lukaris.sas@gmail.com',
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

const consumerSources = [
  ['Ley 1480 de 2011', 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=44306'],
  ['Ley 2439 de 2024', 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=257116'],
];

export const legal = {
  terminos: {
    title: 'Términos y condiciones de uso',
    sections: [
      ['Alcance', 'Estos términos describen el uso de lukaris.one, el acceso informativo a LK ONE, POS, ORDER, LOYALTY y COMMERCE, y los canales de demostración y contratación. Las condiciones particulares de un servicio se presentan antes de contratarlo.'],
      ['Cuentas y acceso', 'Usa datos de registro veraces, protege tus credenciales y limita los permisos de tu equipo según sus funciones. Si administras una cuenta empresarial, confirma que tienes autorización para actuar por la empresa. Notifica por Soporte cualquier acceso no autorizado.'],
      ['Uso permitido', 'Usa el sitio y las aplicaciones respetando la ley y los derechos de terceros. Se prohíbe acceder a cuentas ajenas, suplantar identidades, interferir con el servicio, cargar contenido dañino o usar la plataforma para fraude o comunicaciones no autorizadas.'],
      ['Software y contenido', 'El acceso al software se rige por la licencia y el alcance acordados. Las marcas y materiales pertenecen a sus respectivos titulares. El cliente conserva sus derechos sobre la información que aporta y autoriza su uso para prestar y dar soporte al servicio según lo acordado.'],
      ['Operaciones del comercio', 'Cuando una persona compra o pide a un comercio mediante nuestras herramientas, debe consultar las condiciones, precios y canales de ese comercio. El negocio que ofrece los bienes o servicios responde por su oferta y entrega según su rol y la ley aplicable. Lukaris atiende las incidencias de su propia plataforma.'],
      ['Soporte y disponibilidad', 'Reporta incidencias desde Soporte. Los horarios, niveles de servicio, integraciones y alcances adicionales se fijan en la contratación cuando correspondan. Los mantenimientos, incidentes o fallas de terceros pueden afectar la disponibilidad.'],
      ['Restricciones de acceso y terminación', 'Un incumplimiento, un incidente de seguridad o una obligación legal puede requerir limitar temporalmente el acceso. Se informará cuando sea posible y se aplicarán las condiciones acordadas y los derechos imperativos del usuario.'],
      ['Cambios y reclamaciones', 'Publicaremos las actualizaciones en el Centro legal y comunicaremos los cambios que requieran aviso. Las reclamaciones sobre Lukaris pueden presentarse en Soporte o por el canal utilizado para contratar. Se respetan las garantías y demás derechos que establezca la ley aplicable.'],
    ],
    sources: consumerSources,
  },
  comercial: {
    title: 'Condiciones comerciales y cancelaciones',
    sections: [
      ['Información antes de contratar', 'La oferta debe indicar el proveedor, el servicio y sus funciones, el precio total, la moneda, los impuestos y cargos aplicables, la frecuencia de cobro, la activación y las condiciones de soporte, renovación y cancelación. Solicitar información por WhatsApp no genera por sí solo un cobro.'],
      ['Planes y pruebas', 'Los periodos, límites, complementos y descuentos aplicables se informan en cada oferta. Si hay una prueba, se indicará su duración y qué ocurre al terminar. Los cobros recurrentes y la renovación deben estar informados y aceptados antes de contratar.'],
      ['Cambios y cancelaciones', 'Solicita el cambio o la cancelación por Soporte o por el canal original de contratación e indica el producto, el correo asociado y la referencia del contrato o pago. La fecha efectiva, el acceso restante y los saldos se determinan según las condiciones aceptadas y los derechos legales aplicables.'],
      ['Retracto y devoluciones en Colombia', 'Cuando proceda el retracto en una relación de consumo a distancia, el consumidor puede ejercerlo dentro de cinco días hábiles desde la celebración del contrato de servicios o desde la entrega del bien, según corresponda. Se aplican las excepciones legales, entre ellas los servicios cuya prestación haya comenzado con el acuerdo del consumidor. En comercio electrónico, la devolución por retracto procedente debe tramitarse en un máximo de quince días calendario desde su ejercicio y el cumplimiento de los requisitos aplicables.'],
      ['Reversión de pagos', 'Cuando sea aplicable la reversión por una compra electrónica pagada con un instrumento electrónico, el consumidor debe presentar la queja ante el proveedor y notificar al emisor del instrumento dentro del plazo legal. Aplica en los supuestos legales, como fraude, operación no solicitada, falta de entrega o producto defectuoso o distinto del solicitado.'],
      ['Contrataciones a medida', 'El alcance, hitos, entregables, aceptación, propiedad intelectual y soporte se documentan en la propuesta o contrato. Los trabajos adicionales se acuerdan antes de ejecutarse.'],
    ],
    sources: consumerSources,
  },
  privacidad: {
    title: 'Política de tratamiento de datos personales',
    sections: [
      ['Alcance y roles', 'Esta política orienta el tratamiento de datos relacionado con la landing, solicitudes comerciales, cuentas y soporte de Lukaris. Cuando un comercio decide qué datos recoge de sus clientes o colaboradores y con qué finalidad, debe informarles de su propio tratamiento. Lukaris puede tratar esos datos por instrucciones del comercio para prestar el servicio acordado.'],
      ['Datos y finalidades', 'Podemos tratar datos de identificación y contacto, empresa, cuenta, producto de interés, solicitudes y registros técnicos necesarios para autenticar, proteger y operar el servicio, responder solicitudes, administrar la contratación y cumplir obligaciones aplicables. Evita enviar contraseñas, códigos, datos de tarjetas o información sensible por los canales de soporte.'],
      ['Autorización y comunicaciones', 'Cuando la ley lo exige, solicitaremos autorización previa e informada. El formulario de demostración, si está disponible, solicita autorización para responder y dar seguimiento a esa solicitud. Las comunicaciones comerciales adicionales se gestionan según la autorización aplicable y la posibilidad de dejar de recibirlas.'],
      ['Proveedores y tratamiento internacional', 'La infraestructura de la landing utiliza Cloudflare. Cuando se habilita la recepción del formulario, Supabase almacena las solicitudes. Si eliges WhatsApp, se abre un servicio externo con sus propias condiciones. Las transmisiones y transferencias internacionales se sujetan a los requisitos legales y contractuales aplicables.'],
      ['Seguridad y conservación', 'Los datos se conservan mientras exista una finalidad vigente o una obligación de retención. Para solicitudes comerciales, se mantienen durante la gestión y seguimiento que correspondan. Al finalizar la finalidad y los plazos aplicables, se eliminan o anonimizan según proceda. El acceso debe limitarse a quienes lo requieran para sus funciones.'],
      ['Tus derechos', 'Puedes conocer, actualizar y rectificar tus datos, pedir prueba de autorización cuando sea exigible, consultar el uso dado a los datos, acceder a ellos y solicitar la supresión o revocación cuando proceda. Tras agotar el trámite de consulta o reclamo, puedes acudir a la Superintendencia de Industria y Comercio.'],
      ['Cómo presentar consultas y reclamos', 'Usa los canales de Soporte o el correo de privacidad publicado. Describe tu solicitud, los hechos y un medio de respuesta. Podemos verificar tu identidad o representación por un canal apropiado. En Colombia, la consulta tiene un plazo máximo ordinario de diez días hábiles y el reclamo, de quince días hábiles. Si se requiere una extensión, se informará conforme a la ley.'],
      ['Vigencia y cambios', 'La fecha de entrada en vigencia se indica junto a los datos del responsable. Los cambios sustanciales se comunican a los titulares antes de implementarlos, según corresponda.'],
    ],
    sources: [
      ['Ley 1581 de 2012', 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981'],
      ['Decreto 1074 de 2015', 'https://cancilleria.gov.co/sites/default/files/Normograma/docs/decreto_1074_2015_pr025.htm'],
    ],
  },
  aviso: {
    title: 'Aviso de privacidad',
    sections: [
      ['Antes de enviar información', 'Usamos los datos que envías para atender y dar seguimiento a tu solicitud. Si usas el formulario de demostración, los datos solicitados son nombre, empresa, correo y producto de interés. Si eliges WhatsApp, se tratan el número y el contenido que decidas compartir.'],
      ['Dónde consultar la política', 'En el Centro legal puedes revisar quién es el responsable, las finalidades, los proveedores, los derechos y los pasos para presentar una consulta o reclamo.'],
      ['Datos opcionales y sensibles', 'Evita incluir datos sensibles, credenciales o información de menores en solicitudes de soporte o demostración. Cuando corresponda solicitar datos sensibles o de menores, se informará el carácter facultativo de responder y se aplicarán las garantías correspondientes.'],
    ],
  },
  cookies: {
    title: 'Cookies y tecnologías del navegador',
    sections: [
      ['Preferencia de tema', 'La clave lk-display-mode guarda tu elección de tema en el almacenamiento local del navegador. En los subdominios HTTPS de lukaris.one también se guarda como cookie de preferencia durante un máximo de 365 días desde el último cambio, para compartir el modo Claro, Oscuro o Sistema entre el sitio y las aplicaciones.'],
      ['Controles de la landing', 'Las selecciones del catálogo, la periodicidad mostrada y el configurador funcionan en la página. La preferencia de tema no se usa para mostrar publicidad ni identifica tu cuenta.'],
      ['Sesión y servicios externos', 'Cuando ingresas a una aplicación, el almacenamiento de sesión permite iniciar y mantener el acceso. Los proveedores de infraestructura pueden utilizar tecnologías de seguridad o entrega. Los sitios externos enlazados aplican sus propias condiciones.'],
      ['Cómo gestionar tu preferencia', 'Puedes cambiar el tema en el selector o borrar los datos guardados del sitio desde tu navegador. Borrar el almacenamiento de sesión de las aplicaciones puede requerir iniciar sesión de nuevo.'],
    ],
  },
};
