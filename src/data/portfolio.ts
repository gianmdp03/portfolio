export interface VerifiedLink {
  label: string;
  href: string;
  external?: boolean;
  kind?: 'primary' | 'tonal' | 'inline';
}

export interface EngineeringDecision {
  title: string;
  detail: string;
}

export interface StudioDemo {
  name: string;
  sector: string;
  summary: string;
  href: string;
  captureKey: 'salud' | 'profesional' | 'gastronomia';
  alt: string;
}

export interface CapabilityGroup {
  domain: string;
  technologies: string[];
  evidence: string;
}

export const SITE_META = {
  author: 'Gianluca Castorina',
  handle: 'gianmdp03',
  role: 'Full-Stack Engineer & Co-Founder en Bycode Software',
  location: 'Argentina (UTC-3)',
  availability: 'Disponible para proyectos y roles remotos (LATAM e internacional)',
  email: 'gcastorina234@gmail.com',
  title: 'Gianluca Castorina — Full-Stack Engineer & Co-Founder en Bycode Software',
  description:
    'Portfolio de ingeniería de software de Gianluca Castorina. Cofundador de Bycode Software: arquitectura multi-tenant en producción con Go, TypeScript, Angular, Astro y PostgreSQL detrás de DoctorChart, Pointly y Bycode Studio.',
  githubUrl: 'https://github.com/gianmdp03',
  orgUrl: 'https://github.com/bycode-software',
} as const;

export const NAV_ITEMS = [
  { label: 'Bycode', href: '#bycode' },
  { label: 'DoctorChart', href: '#doctorchart' },
  { label: 'Pointly', href: '#pointly' },
  { label: 'Studio', href: '#bycode-studio' },
  { label: 'Capacidades', href: '#capacidades' },
  { label: 'Contacto', href: '#contacto' },
] as const;

export const BYCODE_ECOSYSTEM = {
  id: 'bycode',
  name: 'Bycode Software',
  headline: 'Un ecosistema de software propio y desarrollo a medida sobre una misma base de ingeniería.',
  lead: 'Cofundada junto a Dante Rognoni en Argentina, Bycode Software opera dos líneas complementarias: productos SaaS multi-tenant en producción —DoctorChart y Pointly— y una división de ingeniería a medida, Bycode Studio.',
  personalRole:
    'Como cofundador e ingeniero full-stack participo de punta a punta en el diseño de arquitectura, servicios en Go, modelado de datos en PostgreSQL, frontends web y despliegue productivo del ecosistema.',
  studioBridge: {
    text: 'La unidad de desarrollo web y software a medida cuenta con su propia sección dedicada más abajo, con alcance, proceso y demos públicas.',
    linkLabel: 'Ir a Bycode Studio',
    href: '#bycode-studio',
  },
  sharedInfrastructure: [
    {
      title: 'API Gateway unificado en Go',
      detail:
        'Un único punto de entrada que valida tokens JWT vía JWKS, inyecta identidad firmada hacia los servicios internos y aplica límites de tasa, concurrencia y CORS estricto.',
    },
    {
      title: 'Motor compartido de suscripciones y límites',
      detail:
        'Servicio de facturación en Go sobre PostgreSQL con modalidad prepaga, integración con Mercado Pago Checkout Pro, cálculo de prorrateo y cola durable de webhooks para sincronizar cuotas.',
    },
    {
      title: 'Portal central y servicios transversales',
      detail:
        'Aplicación Angular para gestionar cuentas, planes y soporte técnico del ecosistema, respaldada por un microservicio interno en Go para conversión de imágenes y correo transaccional.',
    },
  ] satisfies EngineeringDecision[],
  links: [
    { label: 'Visitar bycode.com.ar', href: 'https://bycode.com.ar', external: true, kind: 'primary' },
    { label: 'Organización en GitHub', href: 'https://github.com/bycode-software', external: true, kind: 'tonal' },
  ] satisfies VerifiedLink[],
};

export const DOCTORCHART_CASE = {
  id: 'doctorchart',
  name: 'DoctorChart',
  category: 'HealthTech SaaS · Historias clínicas electrónicas',
  headline: 'Historias clínicas estructuradas, aislamiento estricto por base de datos y documentación determinista.',
  problem:
    'Consultorios independientes y clínicas pequeñas suelen quedar atrapados entre planillas dispersas o software hospitalario lento que frena cada consulta. Necesitan fichas que se adapten a su especialidad sin sacrificar privacidad entre prácticas ni trazabilidad clínica.',
  solution:
    'DoctorChart reúne historias clínicas configurables por especialidad, evoluciones cronológicas, curvas pediátricas OMS 2006, calendario nacional de vacunación, estudios adjuntos, recetas en PDF, teleconsulta y permisos diferenciados para secretaría en una única aplicación web.',
  stack: ['Go 1.27', 'Angular 22', 'TypeScript', 'PostgreSQL (RLS)', 'Astro', 'S3 / R2'],
  decisions: [
    {
      title: 'Aislamiento multi-tenant aplicado por PostgreSQL RLS',
      detail:
        'Las fronteras entre consultorios y especialidades se hacen cumplir directamente en la base de datos mediante políticas Row-Level Security y roles de ejecución restringidos sin privilegios administrativos, impidiendo fugas cruzadas incluso ante una consulta incompleta.',
    },
    {
      title: 'Plantillas configurables con snapshots inmutables',
      detail:
        'Cada profesional adapta campos clínicos a su especialidad. Una vez finalizada una consulta, el registro guarda un snapshot inmutable para que ediciones futuras de la plantilla nunca alteren evoluciones pasadas.',
    },
    {
      title: 'PDF clínicos deterministas y almacenamiento privado',
      detail:
        'Generación de documentos UTF-8 con encabezados privados no cacheables y rechazo explícito de glifos no representables. Los estudios médicos se almacenan aislados detrás de acceso autenticado y optimización controlada.',
    },
    {
      title: 'Curvas pediátricas OMS y agenda con publicación online',
      detail:
        'Veinte curvas antropométricas basadas en referencias OMS 2006 integradas directamente en la ficha clínica, junto a gestión de horarios, secretaría y reserva online.',
    },
  ] satisfies EngineeringDecision[],
  bookingPortal: {
    name: 'TurnosMédicos por DoctorChart',
    summary:
      'Portal público integrado al mismo producto para que pacientes busquen profesionales por modalidad (presencial o teleconsulta), especialidad y ubicación, y consulten o reprogramen turnos con su DNI validado por correo, sin crear cuenta ni exponer datos clínicos.',
    href: 'https://turnosmedicos.bycode.com.ar',
    linkLabel: 'Abrir portal TurnosMédicos',
  },
  architectureNodes: [
    { label: 'Cliente Web', tech: 'Angular 22 · TS' },
    { label: 'API Gateway', tech: 'Go 1.27 · JWT/JWKS' },
    { label: 'Core Clínico', tech: 'Go 1.27 · net/http' },
    { label: 'Datos y Docs', tech: 'PostgreSQL RLS · PDF · R2' },
  ],
  links: [
    { label: 'Sitio oficial', href: 'https://doctorchart.bycode.com.ar', external: true, kind: 'primary' },
    { label: 'Portal TurnosMédicos', href: 'https://turnosmedicos.bycode.com.ar', external: true, kind: 'tonal' },
    { label: 'Arquitectura en GitHub', href: 'https://github.com/bycode-software/doctorchart', external: true, kind: 'tonal' },
  ] satisfies VerifiedLink[],
};

export const POINTLY_CASE = {
  id: 'pointly',
  name: 'Pointly',
  category: 'B2B2C Loyalty SaaS · Fidelización y billetera digital',
  headline: 'Fidelización en segundos en mostrador, respaldada por un ledger de puntos auditable e idempotente.',
  problem:
    'Comercios locales y marcas en crecimiento pierden recurrencia cuando dependen de tarjetas de cartón, planillas propensas a errores o programas que obligan al cliente a descargar una app y crear contraseñas frente a la caja.',
  solution:
    'Pointly combina un panel ágil para comercios —pensado para registrar ventas por documento y canjear premios bajo presión de caja— con una billetera web móvil sin contraseñas ni instalación obligatoria, catálogo de recompensas, promociones con multiplicadores y notificaciones push.',
  stack: ['Go 1.27', 'Angular 22', 'TypeScript', 'PostgreSQL', 'Web Push / Firebase', 'Astro'],
  decisions: [
    {
      title: 'Ledger de puntos en tiempo real con vencimientos',
      detail:
        'Acreditaciones, canjes y ventanas de expiración se calculan desde un libro contable de movimientos en PostgreSQL que conserva historial auditable y snapshots de recompensas, evitando desvíos silenciosos de saldo.',
    },
    {
      title: 'Mutaciones idempotentes frente a redes inestables',
      detail:
        'Las operaciones críticas admiten claves de idempotencia persistidas de forma atómica junto a la transacción, impidiendo cargas o canjes duplicados cuando un comercio reintenta sobre conectividad móvil irregular.',
    },
    {
      title: 'Experiencia sin fricción para cliente y mostrador',
      detail:
        'El cliente consulta saldo y premios desde el navegador por país y documento sin crear contraseñas, mientras el comercio opera altas por QR, pausas o reactivaciones de catálogo y envíos transaccionales vía outbox.',
    },
    {
      title: 'Entrega web móvil hoy y cliente nativo planificado',
      detail:
        'La operación en producción corre sobre la aplicación web responsiva y notificaciones push; el repositorio móvil nativo con Expo se encuentra en fase de planificación y scaffold sobre la misma API en Go.',
    },
  ] satisfies EngineeringDecision[],
  links: [
    { label: 'Sitio oficial', href: 'https://pointly.bycode.com.ar', external: true, kind: 'primary' },
    { label: 'Vista para comercios', href: 'https://pointly.bycode.com.ar/for-businesses', external: true, kind: 'tonal' },
    { label: 'Arquitectura en GitHub', href: 'https://github.com/bycode-software/pointly', external: true, kind: 'tonal' },
  ] satisfies VerifiedLink[],
};

export const BYCODE_STUDIO_SECTION = {
  id: 'bycode-studio',
  name: 'Bycode Studio',
  category: 'División de ingeniería web y software a medida',
  headline: 'Sitios de alto rendimiento, plataformas web y MVPs construidos con el mismo estándar que nuestros SaaS.',
  summary:
    'Bycode Studio traslada la disciplina de producto de Bycode Software a desarrollos a medida para fundadores, consultorios, estudios y comercios. Trabajamos por etapas claras —Discovery, Arquitectura, Build y Producción— con presupuestos orientativos transparentes y entrega estática o full-stack según lo que el negocio realmente necesita.',
  offerings: [
    {
      title: 'Landing Express y presencia comercial',
      detail:
        'Páginas estáticas construidas con Astro, presupuesto estricto de JavaScript, lectura móvil desde 320 px, SEO técnico y consulta directa sin plantillas infladas.',
    },
    {
      title: 'Web comercial, catálogo o reservas',
      detail:
        'Sitios multi-sección con catálogos filtrables, fichas de productos o servicios e integraciones opcionales de turnos, cobros o contenido administrable.',
    },
    {
      title: 'Aplicaciones a medida y MVPs full-stack',
      detail:
        'Sistemas internos, portales con roles y permisos, APIs tipadas y aplicaciones móviles multiplataforma con Expo construidas desde el modelo de datos hasta producción.',
    },
  ] satisfies EngineeringDecision[],
  workflow: ['Discovery', 'Arquitectura', 'Build y QA', 'Producción'],
  demos: [
    {
      name: 'Clínica Albor',
      sector: 'Sector Salud',
      summary: 'Sitio demostrativo para clínica odontológica y medicina preventiva con flujo de solicitud de turnos y especialidades.',
      href: 'https://studio.bycode.com.ar/demos/salud',
      captureKey: 'salud',
      alt: 'Captura real de la demo Clínica Albor en Bycode Studio para el sector salud',
    },
    {
      name: 'Estudio Surco',
      sector: 'Servicios Profesionales',
      summary: 'Demo editorial para estudio de arquitectura y diseño espacial con presentación de obras y consulta de proyectos.',
      href: 'https://studio.bycode.com.ar/demos/profesional',
      captureKey: 'profesional',
      alt: 'Captura real de la demo Estudio Surco en Bycode Studio para servicios profesionales',
    },
    {
      name: 'Tostadero Bruma',
      sector: 'Gastronomía y Comercio',
      summary: 'Demo comercial para cafetería de especialidad y panadería con carta navegable, horarios y reserva de mesa.',
      href: 'https://studio.bycode.com.ar/demos/gastronomia',
      captureKey: 'gastronomia',
      alt: 'Captura real de la demo Tostadero Bruma en Bycode Studio para gastronomía',
    },
  ] satisfies StudioDemo[],
  links: [
    { label: 'Explorar studio.bycode.com.ar', href: 'https://studio.bycode.com.ar', external: true, kind: 'primary' },
    { label: 'Abrir presupuestador', href: 'https://studio.bycode.com.ar/#presupuestador', external: true, kind: 'tonal' },
    { label: 'Resumen en GitHub', href: 'https://github.com/bycode-software/bycode-studio', external: true, kind: 'tonal' },
  ] satisfies VerifiedLink[],
};

export const CAPABILITIES: CapabilityGroup[] = [
  {
    domain: 'Lenguajes',
    technologies: ['Go', 'TypeScript', 'Java', 'JavaScript', 'SQL'],
    evidence:
      'Go para APIs de alta concurrencia y servicios de dominio; TypeScript extremo a extremo en interfaces web; Java en plataformas backend empresariales.',
  },
  {
    domain: 'Backend y APIs',
    technologies: ['Go (net/http, pgx)', 'Node.js', 'Spring Boot', 'REST APIs', 'JWT / JWKS'],
    evidence:
      'Diseño de gateways unificados, control de tasa y concurrencia, suscripciones con webhooks durables, motores PDF UTF-8 y servicios transaccionales sin brokers innecesarios.',
  },
  {
    domain: 'Frontend y Mobile',
    technologies: ['Angular', 'Next.js', 'Astro', 'Expo / React Native', 'HTML & CSS moderno'],
    evidence:
      'Aplicaciones SaaS complejas con flujos clínicos y de mostrador en Angular, sitios estáticos rápidos con Astro, plataformas Next.js y desarrollo móvil multiplataforma con Expo.',
  },
  {
    domain: 'Datos y confiabilidad',
    technologies: ['PostgreSQL', 'Row-Level Security (RLS)', 'Ledgers transaccionales', 'Idempotencia', 'Outbox'],
    evidence:
      'Aislamiento multi-tenant aplicado por motor de base de datos, roles de mínimo privilegio, snapshots inmutables, bloqueo optimista e inicialización atómica de esquemas.',
  },
];

export const PROFILE_FACTS = {
  heading: 'Ingeniería orientada a sistemas que se mantienen claros cuando crecen.',
  paragraphs: [
    'Soy Gianluca Castorina, Full-Stack Engineer en Argentina (UTC-3) y cofundador de Bycode Software. Me enfoco en diseñar, construir y llevar a producción plataformas SaaS multi-tenant y aplicaciones web/móviles de punta a punta.',
    'Trabajo con preferencia por arquitecturas explícitas, tipado estricto, seguridad aplicada desde el modelo de datos y tecnología probada antes que complejidad ornamental. Las implementaciones comerciales de Bycode son privadas; en entrevistas técnicas o llamadas de arquitectura comparto recorridos detallados del diseño y las decisiones detrás de cada sistema.',
  ],
  facts: [
    { label: 'Rol actual', value: 'Full-Stack Engineer & Co-Founder en Bycode Software' },
    { label: 'Base y zona horaria', value: 'Argentina (UTC-3) · Remoto LATAM y mundial' },
    { label: 'Roles objetivo', value: 'Full-Stack · Backend (Go / Java / Node.js) · Frontend (Angular / Next.js / TypeScript)' },
    { label: 'Código y arquitectura', value: 'Reseñas públicas en github.com/bycode-software; walkthroughs técnicos bajo solicitud' },
  ],
};

export const CONTACT_LINKS: VerifiedLink[] = [
  { label: 'GitHub personal (@gianmdp03)', href: 'https://github.com/gianmdp03', external: true },
  { label: 'Organización Bycode Software', href: 'https://github.com/bycode-software', external: true },
  { label: 'bycode.com.ar', href: 'https://bycode.com.ar', external: true },
  { label: 'doctorchart.bycode.com.ar', href: 'https://doctorchart.bycode.com.ar', external: true },
  { label: 'pointly.bycode.com.ar', href: 'https://pointly.bycode.com.ar', external: true },
  { label: 'studio.bycode.com.ar', href: 'https://studio.bycode.com.ar', external: true },
];
