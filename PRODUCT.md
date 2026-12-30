# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7.5.5 (static output, zero backend, HTML/CSS/TypeScript-first; Preact excluded unless strictly justified by complex interactivity).

## Users

- **Recruiters y equipos de ingeniería:** evalúan en 30 segundos quién es Gianluca Castorina, qué construye en producción y qué nivel de rigor técnico aporta en backend, frontend, datos y arquitectura.
- **Clientes potenciales y fundadores:** evalúan la madurez de los productos propios de Bycode Software y la capacidad de ejecución de Bycode Studio para web y software a medida.
- **Ingenieros y pares técnicos:** inspeccionan decisiones verificables de arquitectura (multi-tenancy con PostgreSQL RLS, ledgers idempotentes, gateways unificados, rendimiento estático y Core Web Vitals).

## Product Purpose

Portfolio personal de ingeniería de software de **Gianluca Castorina** (`gianmdp03`), Full-Stack Engineer y cofundador de **Bycode Software** (Argentina, UTC-3). Demuestra productos reales en producción, criterio de producto y rigor técnico mediante evidencia visual auténtica y decisiones de ingeniería verificables, listo para despliegue estático sin backend.

## Positioning

En lugar de listar tecnologías aisladas o proyectos académicos, el portfolio se articula sobre el ecosistema real cofundado en **Bycode Software** —mostrando cómo una misma base de ingeniería (Go, PostgreSQL, Angular, Astro y arquitectura multi-tenant) sostiene dos productos SaaS comerciales (**DoctorChart** y **Pointly**) y una división de desarrollo a medida (**Bycode Studio**).

## Operating Context

- Sitio estático puro desplegable en GitHub Pages o hosting estático equivalente (sin backend, sin API routes, sin formularios simulados, sin fetch en runtime para contenido principal).
- Idioma base: español profesional, conciso y verificable.
- Navegación y contenido 100% legibles y operativos incluso con JavaScript deshabilitado.
- Evaluado tanto en escritorio amplio (1280–1920 px) como en móviles compactos (desde 320 px), por teclado y con preferencia `prefers-reduced-motion`.

## Capabilities and Constraints

- **Lista cerrada y orden editorial obligatorio:** 1) Bycode Software → 2) DoctorChart (incluyendo su portal público TurnosMédicos) → 3) Pointly → 4) Bycode Studio. Prohibido incluir otros repositorios, proyectos de terceros o trabajos antiguos.
- **Restricciones tecnológicas:** Astro estable (`7.5.5`), HTML semántico, CSS moderno y TypeScript nativo. Prohibido React, Next.js, Angular, Vue, Svelte, Solid, GSAP, Framer Motion, WebGL, canvas persistente o animaciones pesadas.
- **Privacidad y veracidad:** Solo publicar enlaces públicos verificados (`bycode.com.ar`, `doctorchart.bycode.com.ar`, `turnosmedicos.bycode.com.ar`, `pointly.bycode.com.ar`, `studio.bycode.com.ar` y sus 3 demos públicas, `github.com/gianmdp03`, `github.com/bycode-software` y sus 3 reseñas de arquitectura). Nunca enlazar repositorios privados ni exponer datos reales de pacientes, clientes, endpoints internos o credenciales.
- **Ausencias explícitas (no fabricar):** No hay CV personal para descargar; no incluir sección académica, idiomas, años de experiencia, métricas inventadas, clientes ficticios ni funcionalidades no verificadas. `pointly-mobile` (Expo) figura como planificado/scaffold y no debe presentarse como app nativa ya publicada en producción.
- **Presupuesto de entrega:** JS inicial ideal 0–15 KB comprimido (objetivo ≤25 KB), fuentes WOFF2 autohospedadas, imágenes optimizadas vía `astro:assets` (WebP/AVIF) con dimensiones fijas, cero overflow horizontal sin parchear con `overflow-x: hidden` en `html`/`body`.

## Brand Commitments

- Identidad personal de **Gianluca Castorina**, diferenciada de forma clara del portfolio de Dante Rognoni (`danrognoni.github.io`), tomado únicamente como referencia de madurez visual y contraste, nunca como plantilla de layout, paleta calcada ni copy.
- Sensibilidad editorial contemporánea con alto contraste entre superficies claras tipo papel y superficies carbón/tinta, acentos controlados y personalidad distinguible por producto dentro de un mismo sistema.

## Evidence on Hand

- Perfil público verificado: `https://github.com/gianmdp03` y correo `gcastorina234@gmail.com`.
- Organización y reseñas públicas de arquitectura: `https://github.com/bycode-software`, `/doctorchart`, `/pointly`, `/bycode-studio`.
- Sitios y demos públicos verificados (HTTP 200): `https://bycode.com.ar`, `https://doctorchart.bycode.com.ar`, `https://turnosmedicos.bycode.com.ar`, `https://pointly.bycode.com.ar`, `https://studio.bycode.com.ar` (`/demos/salud`, `/demos/profesional`, `/demos/gastronomia`).
- Capturas reales con datos ficticios/ilustrativos de las interfaces públicas de Bycode, DoctorChart, Pointly y Bycode Studio.
- Arquitectura verificada en solo lectura sobre repositorios autorizados de Bycode (Go 1.27, Angular 22, Astro 7, PostgreSQL con RLS y ledgers transaccionales).

## Product Principles

1. **Evidencia antes que adjetivos:** cada afirmación técnica se apoya en productos verificables, decisiones arquitectónicas concretas y capturas auténticas.
2. **Narrativa antes que contenedores:** la secuencia Bycode → DoctorChart → Pointly → Bycode Studio marca el ritmo editorial, evitando rejillas repetitivas de tarjetas idénticas.
3. **Máxima calidad por byte:** cero JS innecesario, motion compositor-friendly y lectura completa sin depender de scripts.
4. **Mobile diseñado de raíz:** cada vista se piensa desde 320 px con orden de lectura, legibilidad de capturas y ergonomía táctil reales.

## Accessibility & Inclusion

- Conformidad WCAG AA en contraste (≥4.5:1 cuerpo, ≥3:1 display/elementos grandes), semántica HTML (un `<h1>` por página, jerarquía ordenada, landmarks, skip link), foco visible en teclado, áreas táctiles ≥44×44 px, zoom 200% funcional y soporte real para `prefers-reduced-motion`.
