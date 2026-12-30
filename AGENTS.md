# AGENTS.md — Portfolio de Gianluca Castorina

## 1. Misión y alcance

Construir y mantener un portfolio personal de ingeniería de software de máxima calidad visual y técnica, con especial énfasis en productos reales, criterio de producto y rigor de ingeniería. Debe servir tanto para recruiters y clientes como para ingenieros que quieran evaluar capacidades técnicas.

El portfolio pertenece a **Gianluca Castorina** (GitHub: `gianmdp03`), Full-Stack Engineer y cofundador de Bycode Software. El contenido publicado debe ser verificable, profesional y conciso.

Estas reglas son permanentes. El prompt de implementación define el trabajo puntual; este archivo define los invariantes de cualquier cambio futuro. Cumplir también las instrucciones particulares de las skills y de los MCP disponibles, siempre que no contradigan las restricciones explícitas del usuario.

## 2. Tecnología obligatoria y límites

- Utilizar **la última versión estable de Astro disponible al inicio de la implementación**, confirmada con el registro oficial de npm, documentación oficial y Context7. No fijar una versión por memoria. No instalar beta, alpha, canary, RC ni dependencias experimentales. Registrar las versiones reales y usar un lockfile.
- Generar un sitio estático de Astro: páginas, componentes `.astro`, HTML prerenderizado, CSS y datos tipados locales. El sitio debe poder desplegarse en un hosting estático, incluido GitHub Pages, sin servidor de aplicación.
- **Sin backend**: no API routes de servidor, SSR dinámico, bases de datos, autenticación, workers de negocio ni servicios de procesamiento. No utilizar Astro Actions para simular un backend. Un Gist público es una posibilidad excepcional de contenido auxiliar, preferentemente leído durante el build; nunca una obligación, un sustituto de backend ni un requisito para mostrar el contenido principal. No exponer tokens ni configurar servicios externos sin necesidad.
- Priorizar HTML semántico, CSS nativo moderno y JavaScript/TypeScript nativo. TypeScript se compila a JavaScript; no hidratar contenido que ya funciona estáticamente.
- Si una interacción compleja demuestra que lo necesita, **Preact es el único framework de UI permitido**. Primero justificar por qué no alcanza HTML/CSS/TS nativo; después usar una isla pequeña, aislada y con la directiva de hidratación menos costosa apropiada. No instalar Preact preventivamente.
- Prohibidos como implementación del portfolio: Angular, React, Next.js, Vue, Svelte, Solid, otros frameworks de UI, librerías de animación generalistas y una SPA global. Se permite mencionar estas tecnologías cuando sean parte comprobada del stack profesional o de un proyecto.
- No importar componentes, CSS de marca, bundles, dependencias, secretos ni código ejecutable de los productos de Bycode al portfolio. Usarlos exclusivamente como fuentes de investigación y de capturas autorizadas.
- Evitar dependencias innecesarias; preferir CSS de componentes y tokens compartidos. Herramientas de desarrollo y pruebas que no formen parte del bundle final sí son válidas si aportan valor.

## 3. Fuente de verdad, alcance editorial y privacidad

Fuentes autorizadas, en orden de utilidad para cada dato:

1. Perfil público `https://github.com/gianmdp03` y su README: posicionamiento profesional, proyectos destacados y enlaces públicos.
2. Repositorios de **Bycode Software** accesibles en el workspace o mediante GitHub CLI y contenidos públicos oficiales de sus productos: verificar funcionalidades, implementaciones, arquitectura, versiones y estado real.
3. Material visual aprobado y capturas de sitios o demos reales, con datos ficticios.

**Lista cerrada de proyectos y marcas a mostrar:**

- Bycode Software (presentación del ecosistema con una mención breve y enlace a Bycode Studio, sin duplicar su caso).
- DoctorChart (Doctor Chart).
- Pointly.
- Bycode Studio (sección propia y diferenciada del caso Bycode).

Mantener este orden editorial de los cuatro bloques de trabajo destacado: Bycode → DoctorChart → Pointly → Bycode Studio. No mezclar la presentación de la empresa con la sección propia de Studio.

Si un portal de turnos público pertenece de forma comprobable a DoctorChart, mencionarlo como parte de ese caso y no como un proyecto independiente. No agregar repositorios, forks, trabajos viejos ni proyectos de terceros, aunque estén fijados en GitHub o disponibles en el workspace. No mostrar Julieta Photography ni incorporar los logros de otros autores. El portfolio anterior puede consultarse solamente si el usuario lo ofrece como fuente de información personal, no como base de código.

Enlaces públicos observados en el perfil, sujetos a verificación antes de publicar:

- GitHub personal: https://github.com/gianmdp03
- Organización: https://github.com/bycode-software
- Bycode: https://bycode.com.ar
- Bycode Studio: https://studio.bycode.com.ar
- DoctorChart: https://doctorchart.bycode.com.ar
- Pointly: https://pointly.bycode.com.ar
- Reseñas públicas de proyectos: https://github.com/bycode-software/doctorchart, https://github.com/bycode-software/pointly, https://github.com/bycode-software/bycode-studio.

No proporcionar enlaces a repositorios privados ni fingir demos públicas. Agregar enlaces públicos solo si se verifican y están autorizados.

- No inventar años de experiencia, cargos, títulos, certificados, clientes, facturación, porcentajes, usuarios, benchmarks, cifras de seguridad ni funcionalidades. Diferenciar aportes personales acreditados de resultados del equipo/cofundadores. No afirmar cumplimiento de normas, garantías absolutas de seguridad o rendimiento sin evidencia válida.
- Por ahora no hay CV personal: no solicitarlo ni condicionar el trabajo a él; no incluir un CV, enlace de descarga, sección de formación o datos personales no confirmados. El portfolio de Dante Rognoni es únicamente una referencia visual, nunca una fuente factual sobre Gianluca.
- No mostrar información clínica, pacientes, clientes reales, credenciales, tokens, PII, nombres internos, endpoints privados, configuraciones sensibles, secretos, registros privados ni código propietario. No transmitir archivos privados a servicios externos o de IA visual.
- Los repositorios de referencia son de solo lectura. No editar, formatear, migrar, hacer commits/push, desplegar, abrir issues o modificar permisos en ellos. No publicar el nuevo portfolio sin autorización específica.
- Si hay contradicciones entre fuentes, preferir evidencia directa y reciente, registrar dudas y omitir lo no verificable. No rellenar huecos con IA. No crear páginas vacías ni placeholders visibles.

## 4. Orquestación de skills y MCP

Localizar y leer las skills reales instaladas en el workspace; no asumir que su resumen reemplaza el SKILL.md. Leer las referencias obligatorias y ejecutar los scripts documentados cuando existan. No inventar comandos ni rutas. Usar cada skill en una función distinta:

| Recurso | Responsabilidad exclusiva/principal |
|---|---|
| `ui-ux-pro-max` | Investigación de estilos, paleta, parejas tipográficas, composición, jerarquía visual, patrones UX y accesibilidad. Consultar el dataset y stack Astro; generar un sistema de diseño coherente, no copiar plantillas. |
| `impeccable` | Dirección de arte, craft y refinamiento visual. Leer `reference/craft-floor.md` antes de editar UI si la versión instalada así lo exige. Usar el modo apropiado (Persuade/Experience, y Read para casos técnicos); aplicar `shape`, `layout`, `typeset`, `colorize`, `animate`, `critique`, `audit`, `polish`, `harden`, `adapt` y `optimize` según su documentación vigente, no como ritual ni como rediseños incompatibles. |
| `mobile-responsive` | Estrategia mobile-first, prevención de overflow, ergonomía táctil y auditoría real multi-ancho con su script Playwright si está disponible. |
| `ui-quality-rules` | Auditoría anti-slop, criterios de interacción, legibilidad, accesibilidad, contenido límite, estados y pruebas estáticas/renderizadas. Aplicar las reglas pertinentes al portfolio, no inventar formularios, loaders o estados innecesarios. |
| `web-design-guidelines` | Auditoría final puntual de código y UX/accesibilidad con hallazgos `file:line`. Corregir los problemas confirmados. |
| Inspo | Investigación visual y exploración de referencias pertinentes; extraer principios de diseño sin replicar páginas ni activos ajenos. |
| Context7 MCP | Documentación actualizada y específica de las versiones realmente instaladas (Astro, Preact solo si se usa y APIs relevantes). Contrastar con fuentes oficiales. No guiarse por APIs obsoletas. |
| Chrome DevTools MCP | Verificación del sitio real en navegador: screenshots, responsive, DOM, consola, red, rendimiento, Web Vitals de laboratorio, accesibilidad y flujos. Medir el build de producción. |

**Excluir por completo** las skills `angular-developer` y `angular-design-excellence`. No leerlas/aplicarlas para la construcción de este portfolio aunque los proyectos exhibidos utilicen Angular.

Orden de coordinación: investigar → sistema de diseño → dirección de arte original → implementación Astro → validación responsive temprana → auditoría crítica → correcciones → verificación final. No dejar que una auditoría secundaria cambie arbitrariamente el sistema de diseño o introduzca dependencias. Resolver conflictos en este orden: intención y restricciones del usuario, accesibilidad/privacidad/funcionalidad real, rendimiento, coherencia visual, sugerencias de skills.

Si una skill o MCP no está disponible, reportar el nombre exacto y continuar con una alternativa local razonable; no fingir haberla usado.

## 5. Dirección estética y experiencia

- Referencia visual autorizada: https://danrognoni.github.io/ y la captura facilitada. Solo inspiración de alto nivel (paleta sobria, contraste oscuro/claro, tipografía contemporánea, presentación editorial de productos). **No clonar su layout, composición sección por sección, copy, imágenes, identidad, iconografía ni detalles reconocibles.**
- Crear una identidad propia, editorial y tecnológica: fondos carbón/tinta, blancos cálidos o neutros, acentos controlados elegidos por el sistema de diseño, tipografía expresiva de gran tamaño y texto funcional muy legible. Se permite explorar acentos por producto sin perder cohesión.
- Elegir una dirección distintiva y sostenerla a lo largo de todo el sitio. Diseñar la narrativa antes que los contenedores. Priorizar una portada memorable, proyectos con jerarquía clara, capturas reales amplias, casos técnicos condensados y contacto directo.
- Evitar estilo de plantilla de IA: rejillas de cards repetidas, abuso de bordes y pastillas, colores de neón arbitrarios, exageración de glassmorphism, texto diminuto, bloques genéricos, números decorativos, iconos sin función, frases autoelogiosas, etiquetas redundantes, barras de habilidad inventadas y fondos que distraigan.
- No convertir la página en un dashboard. Mostrar ingeniería a través de evidencias, decisiones, diagramas pequeños cuando aclaren algo verificable y capturas auténticas. El portfolio debe funcionar incluso si solo se escanea durante treinta segundos.
- Textos específicos, humanos y escaneables. Priorizar español como idioma base salvo indicación explícita distinta; si se aprueba otro idioma, servirlo con rutas estáticas, traducción completa y sin librería i18n en cliente.
- Navegación y CTAs funcionales: proyectos, perfil/capacidades, contacto y enlaces públicos relevantes. Nunca botones falsos, links rotos, formularios que aparenten enviar o llamadas a la acción inertes.

## 6. Motion: ambición visual sin costo excesivo

La animación está al servicio de la lectura y el carácter del sitio; no debe ser un requisito para acceder al contenido.

- Preferir transición CSS de `opacity` y `transform`, estados hover/focus-visible, microinteracciones, una entrada de portada breve, discretos reveals por sección y cambios cromáticos controlados.
- Usar animaciones dependientes del scroll solo como mejora progresiva con detección de soporte. Si hace falta JavaScript para revelar elementos, una única solución mínima con IntersectionObserver, sin listeners pesados ni librerías. El contenido debe permanecer visible si falla JS.
- No usar GSAP, Framer Motion, WebGL, canvas persistente, vídeos de fondo autoplay, parallax complejo, partículas, smooth scroll artificial, scroll hijacking, cursor personalizado, animaciones infinitas decorativas ni loops globales con requestAnimationFrame. No animar filtros, sombras enormes, blur, tamaños o propiedades que disparen reflow/repaint en cada frame.
- Limitar capas y `will-change`; no aplicarlo globalmente. Evitar grandes fondos con filtros animados o glassmorphism móvil.
- Respetar `prefers-reduced-motion`, foco y teclado; no retrasar interacción, lectura ni descarga. La experiencia táctil no depende de hover. Reducir efectos costosos en pantallas pequeñas.
- Probar durante scroll y navegación con throttling de CPU/red y sin throttling. No confundir animación vistosa con buena animación.

## 7. Rendimiento y entrega estática

Objetivo: el contenido principal es HTML/CSS utilizable sin JavaScript.

Presupuestos orientativos de producción (gzip/Brotli; documentar desviaciones con medición y reducir primero):

- JS inicial: idealmente 0–15 KB comprimidos; objetivo ≤25 KB. Si supera 40 KB, corregir o demostrar por qué la funcionalidad indispensable lo exige.
- No cargar JavaScript de librerías de interfaz o animación innecesarias. Medir dist generado y transferencia real, no solo package.json.
- Evitar fetch en runtime para contenido principal. Información de GitHub y fuentes privadas: sincronizar a contenido local revisado durante desarrollo/build si corresponde.
- Fuentes locales WOFF2, licenciadas, con subsets/variantes prudentes, `font-display` apropiado y preload solo si es útil para el LCP.
- Imágenes optimizadas con Astro cuando corresponda, variantes responsivas, dimensions/ratio declarados, WebP/AVIF, alt significativo, carga diferida fuera de viewport; nunca lazy-load de la imagen LCP. Evitar iframes de productos en vivo y capturas enormes sin procesar.
- Objetivos de auditoría de producción: Lighthouse móvil Performance ≥95, Accessibility ≥95, Best Practices ≥95, SEO ≥95 cuando el entorno permita medirlo; CLS ≤0.1, LCP ideal ≤2.5 s y buen tiempo de respuesta de interacción. Son objetivos y mediciones de laboratorio, no afirmaciones sobre datos reales de campo. Registrar dispositivo, red/CPU, URL y build. Informar medido vs. no medido.
- No agregar trackers ni analytics sin permiso. Preparar SEO semántico, metadata, OG, canonical coherente con el destino verificado, robots y sitemap cuando corresponda. No inventar el dominio final; dejar la configuración documentada.

## 8. Móvil, accesibilidad y robustez

- Diseño auténticamente mobile-first. Verificar anchos de 320, 375/390, 414, 768, 1024, 1280, 1440 y 1920 px; también altura reducida y orientación horizontal cuando sea pertinente.
- Cero overflow horizontal del documento. **Prohibido taparlo con `overflow-x: hidden` en html/body.** Identificar el elemento causante, corregir restricciones de grid/flex, min-width, wrapping, escalado y posicionamiento. Recortes intencionales exclusivamente dentro de componentes decorativos, sin ocultar contenido o foco.
- Enlaces/controles con área táctil de al menos 44 × 44 px cuando sea posible; inputs de al menos 16 px si existe alguno. Menú, anchors, imágenes y CTA utilizables en 320 px. Nada depende de hover.
- Semántica HTML, un H1 por página, encabezados ordenados, landmark, skip link, foco visible, teclado, contraste WCAG AA, alt text, reduced motion y comportamiento correcto a zoom 200%.
- Probar textos largos, nombres, URLs, falta de imagen y variaciones de contenido. No permitir collage de pantallas ilegibles al convertirlo a móvil.
- No afirmar compatibilidad browser/device no ensayada. Documentar pruebas efectuadas y limitaciones.

## 9. Pruebas y criterio de finalización

Antes de dar una entrega por terminada:

1. Verificar versión estable de Astro, dependencias y lockfile.
2. Ejecutar comprobación de tipos/astro check (si se configura), build estático y preview del build de producción. Resolver errores.
3. Navegar todas las secciones y rutas; comprobar menú, navegación por teclado, enlaces, contacto, estados interactivos y modo reduced-motion. Verificar base path y assets si se despliega en GitHub Pages.
4. Capturar vistas desktop y móvil en Chrome DevTools, además de anchos intermedios. Revisar cada captura visualmente. Ejecutar la prueba de overflow de la skill y corregir causas, no síntomas.
5. Usar impeccable para critique/audit/polish/optimize, ui-quality-rules para auditoría de reglas aplicables, y web-design-guidelines para hallazgos concretos. Corregir y repetir comprobaciones relevantes.
6. Medir JS/CSS, imágenes, red, consola, LCP/CLS, trazas de scroll y rendimiento. No declarar puntuaciones no medidas.
7. Revisar evidencia factual, enlaces publicables, atribución personal y ausencia de información privada. Ningún archivo .env, token o captura de datos reales dentro del build.
8. Entregar una síntesis breve con qué se construyó, fuentes utilizadas, decisiones, versiones, recursos/skills ejecutados, pruebas y métricas medidos, limitaciones restantes y comandos de desarrollo/build. No hacer deploy ni push por iniciativa propia.

**La excelencia visual y técnica debe comprobarse en el resultado real, no mediante adjetivos en el informe.**
