# CONTEXTO DEL PROYECTO: IESPH-VANILLA

> **Documento de Contexto Técnico, Datos del Sitio Original y Guía de Réplica Modular**  
> **Repositorio**: IESPH-VANILLA (HTML5, Tailwind CSS v4, JavaScript Vanilla)  
> **Referencia Oficial**: [https://iesphuanta.edu.pe/](https://iesphuanta.edu.pe/)  
> **Denominación Oficial Canónica**: **Instituto de Educación Superior Público "Huanta" (IESPH)**  
> *(Prohibido terminantemente el uso del término "Tecnológico" o la sigla "IESTP")*

---

## 1. Propósito y Enfoque de Desarrollo

Este repositorio tiene como propósito construir una réplica fiel, elegante y de alto rendimiento del portal institucional oficial del **IESPH**, respetando la estética, jerarquías, colores, tipografías y orden de secciones del sitio web original desarrollado en WordPress.

### Principios Rectores:
1. **Cero Sobreingeniería (KISS & YAGNI)**: Sin frameworks pesados (sin React, Vue o Angular), sin bundlers complejos ni configuraciones innecesarias. 
2. **Modularidad Nativa**: Arquitectura desacoplada en archivos HTML atómicos (`components/*.html`) orquestados de forma asíncrona mediante un cargador ligero en `js/app.js`.
3. **Estándares Web Modernos**: HTML5 semántico, Tailwind CSS v4 compilado mediante CLI oficial y JavaScript Vanilla (ES6+) estructurado y legible.
4. **Fidelidad Visual y Accesibilidad**: Contrastes certificados WCAG 2.1 AA, adaptación fluida para móviles y orden estructurado de encabezados (`h1` a `h4`).

---

## 2. Uso del Ecosistema MCP (Model Context Protocol)

Para asegurar la calidad, precisión y mantenimiento ágil del proyecto, se establece el siguiente protocolo de uso de herramientas MCP:

### A. Chrome DevTools MCP & Browser Automation
* **Inspección en Vivo de Estilos y Métricas**:
  * Auditoría directa del DOM, estilos computados (`getComputedStyle`), box-sizing, márgenes y paddings comparados contra el sitio en producción `https://iesphuanta.edu.pe/`.
  * Verificación de contrastes cromáticos y accesibilidad en textos y botones píldora.
* **Validación Responsiva Multi-dispositivo**:
  * Emulación y captura en resoluciones estándar: Móvil (375px y 414px), Tablet (768px y 1024px) y Escritorio (1280px, 1440px y 1920px).
* **Auditoría de Rendimiento y Core Web Vitals**:
  * Medición de Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS) e Interaction to Next Paint (INP) garantizando puntuaciones superiores a 90 en Lighthouse sin el sobrepeso de scripts de WordPress.

### B. Context7 MCP
* **Documentación Oficial en Tiempo Real**:
  * Consulta directa de especificaciones actualizadas de Tailwind CSS v4 (`@theme`, directivas de gradientes, compatibilidad con `background-clip: text`).
  * Consulta de estándares de APIs nativas de JavaScript (IntersectionObserver, Web Animations API, Fetch API).

---

## 3. Datos Técnicos Extraídos de la Web Original (`https://iesphuanta.edu.pe/`)

### A. Arquitectura y Stack del Sitio en Producción
* **CMS**: WordPress
* **Tema Base**: `Itfirm` v1.3.8 (Case-Themes / ThemeForest), diseñado para empresas de tecnología, ingeniería y soluciones de software.
* **Constructor Visual**: Elementor + Elementor Header & Footer Builder.
* **Sliders / Hero**: Slider Revolution (`revslider` v6.7.15).
* **Formularios y Plugins**: Contact Form 7 v6.1.6, Case Theme Core, WooCommerce + WPC Smart Suite.

### B. Paleta Cromática Institucional (Tokens Oficiales)
Extraída de las declaraciones `:root` e `itfirm-theme-inline-css`:

```css
:root {
  /* Colores Principales */
  --primary-color: #7114EF;       /* Púrpura Institucional Huanta (RGB: 113, 20, 239) */
  --secondary-color: #1475F7;     /* Azul Tecnológico (RGB: 20, 117, 247) */
  --third-color: #08D9FF;         /* Cian de Acento y Alto Contraste (RGB: 8, 217, 255) */

  /* Superficies Oscuras */
  --surface-dark: #0F223A;        /* Barra Superior (Topbar) y Footer Institucional */
  --surface-navy: #0A1626;        /* Contenedores de fondo profundo */

  /* Superficies Claras */
  --bg-light: #F8FAFC;            /* Fondo base de secciones intermedias */
  --card-bg: #FFFFFF;             /* Tarjetas y contenedores con elevación */

  /* Tipografía y Lectura */
  --text-title: #000001;          /* Títulos principales (negro azulado profundo) */
  --text-body: #383838;           /* Párrafos y contenido de lectura regular */
  --text-muted: #666666;          /* Subtítulos y textos secundarios */

  /* Gradientes de Marca */
  --gradient-brand: linear-gradient(90deg, #7114EF 0%, #1475F7 50%, #7114EF);
  --gradient-brand-smooth: linear-gradient(135deg, #7114EF 0%, #1475F7 100%);
}
```

### C. Tipografía y Escala de Jerarquía Visual
Fuentes Google Fonts enlazadas en el proyecto (según el sitio oficial):
1. **Fira Sans** (`weights: 400, 500, 600, 700, 800`): Títulos principales del Hero Slider (`72px–74px`, peso `700`) y contadores numéricos destacados (`60px` en `ct-banner1`).
2. **Roboto** (`weights: 400, 500, 700`): Pastillas y párrafos descriptivos del Hero Slider.
3. **Poppins** (`weights: 300, 400, 500, 600, 700`): Títulos de sección (`h2`–`h4`), tarjetas y encabezados (`.font-heading`).
4. **Nunito** (`weights: 300, 400, 600, 700, 800, 900`): Tipografía base de lectura (`body`) y texto general.

**Escala Visual de Referencia**:
* **Hero H1 / H2 (Slider Revolution)**: `72px–74px` (Desktop) / `50px` (Tablet) / `32px` (Mobile), `Fira Sans` peso `700`, `line-height: 1.08`.
* **Badge / Pre-título**: Píldora blanca `.ct-service-sub-pill` (`border-radius: 46px`, `line-height: 46px`) o subtítulo con línea lateral (`.ct-sub-line-right` / `.ct-sub-line-right-blue`).
* **H2 (Títulos de sección)**: `32px` a `36px`, `Poppins` `font-weight: 700–800`.
* **H3 / H4 (Tarjetas y servicios)**: `18px` a `24px`, `font-weight: 700`.
* **Párrafo base (Body)**: `15px` a `17px`, `line-height: 1.6`–`1.75`, color `#383838` / `#666666`.
* **Botones de acción**: Píldora completa (`rounded-full`) o rectangular (`rounded-[5px]` en Video CTA) con gradiente institucional.

### D. Iconografía
* En el sitio original se cargan bibliotecas como FontAwesome, Flaticon y Caseicon.
* En **IESPH-VANILLA** se utilizan los archivos locales `css/flaticon.css`, `css/flaticon2.css` + `fonts/flaticon*` junto con **Font Awesome 6.5.1** vía CDN y SVGs limpios en línea.

---

## 4. Estado Actual de Secciones y Páginas Replicadas

### A. Landing Page (`index.html`) — Orden Oficial Completado
La página principal replica exactamente las secciones de `https://iesphuanta.edu.pe/` en este orden:
1. **Header & Topbar Institucional** (`components/navbar.html`): Barra superior de contacto + header con logo sesgado y fijación automática en scroll (`fixed top-0`).
2. **Hero Slider + 5 Tarjetas + Enlaces de Interés** (`components/hero.html`): Slider de 2 diapositivas (`Fira Sans` + `Roboto`), 5 tarjetas `.ct-fancy-box-layout5` centradas sobre la línea divisoria (`flow-root` + `lg:-mt-[118px]`) y fila de logos oficiales (MINEDU, Titula, Registra, Avanza).
3. **Sobre Nuestro Instituto** (`components/nosotros.html`): Reseña institucional, `.ct-fancy-box-layout1.style2`, `.ct-info-box2.style1` y banner circular `.ct-banner3` con contador dinámico `39 Años`.
4. **Banner Video CTA & 4 Contadores** (`components/estadisticas.html`): Fondo `Mesa-de-trabajo-1-4.png`, botón play `.ct-video-button.style1` (modal `#video-modal`) y caja flotante `-mt-[75px]` con 4 contadores hexagonales animados (`3000+`, `50+`, `5`, `3`).
5. **Nuestros Servicios Destacados** (`components/servicios.html`): 4 tarjetas `.ct-service-external1` sobre `h2-bg-section-02.jpg` con expansión superior, onda SVG curva y rotación/inversión de ícono en hover.
6. **¿Por qué elegirnos? — Misión, Visión y Valores** (`components/mision-vision.html`): Pestañas horizontales `.ct-tabs3` + banner `.ct-banner2` con puntos flotantes sobre `h2-bg-section-04.jpg`.
7. **Académicos Internos** (`components/servicios-internos.html`): 3 columnas `.ct-pricing-layout1` alineadas por la base (`Laboratorios`, `Biblioteca`, `Red Telemática`) con franja gradiente y filas alternadas sobre `h2-bg-section-06.jpg`.
8. **Acontecimientos Resaltantes** (`components/galeria.html`): Galería `.ct-gallery-carousel1.style1` con marcos blancos, lightbox `#gallery-lightbox` y cursor `DRAG` sobre `h3-bg-section-04.jpg`.
9. **Testimonios** (`components/testimonios.html`): Carrusel `.ct-testimonial-carousel5` de altura fija (`.ct-testimonial-stage` sin parpadeos), hover en comillas, paginación `slick-dots-style2` y arrastre real (`DRAG`) sobre `h3-bg-section-05.jpg`.
10. **Footer Institucional** (`components/footer.html`): 4 columnas sobre `bg-footer1.jpg`, copyright y botón flotante `#scroll-to-top`.

### B. Páginas Internas (`pages/`) — Estado de Avance
* **Completadas con fidelidad oficial (Menú *Nosotros*)**:
  * `pages/nosotros.html` — *Presentación* (`#ct-pagetitle`, `.ct-banner1` con círculo azul animado `el-bounce`, contador `39` dinámico y botón `.ct-button-video1`).
  * `pages/vision-mision-valores.html` — *Visión, Misión y Valores* (reutiliza `components/mision-vision.html` mediante clase `body.page-mision-vision`).
  * `pages/organizacion-institucional.html` — *Organización Institucional* (organigrama oficial `organigrama-iesph.png`).
  * `pages/plana-jerarquica.html` — *Plana jerárquica* (Director General `director-esau.png` + directorio de 12 autoridades y coordinadores).
  * `pages/plana-docente.html` — *Plana docente* (6 tablas zebra por programa/área con colores oficiales y enlaces `Ver` a CVs).
  * `pages/local.html` — *Locales* (`h3-bg-slider1.jpg`, subrayado ondulado `.ct-highlight-wave` y carrusel `#local-gallery-carousel`).
  * `pages/admision.html` — *Admisión 2026* (5 tarjetas `.ct-fancy-box-layout5`, requisitos en 2 columnas, tabla de costos, acordeón `.ct-accordion1.style2`, cuadro de vacantes, cronograma y CTA sobre `team-bg-section.png`).
  * `pages/matricula.html` — *Matrícula* (definición, requisitos `.ct-fancy-box-layout1.style2`, tarifario de matrícula, reserva de matrícula sobre `team-bg-section.png` y aviso de fechas).
  * `pages/becas-y-creditos.html` — *Becas y Créditos* (introducción, 5 bloques `.ct-fancy-box-layout1.style2` + tablas de becados por primeros puestos y banda inferior `team-bg-section.png`).
  * `pages/diseno-y-programacion-web.html` — *Diseño y Programación Web* (`.ct-banner4`, `.ct-process-grid2` con 3 módulos, pestañas de perfil/competencias, acordeón 6 semestres + botón `Horario` y `.ct-testimonial-carousel8`).
  * `pages/enfermeria-tecnica.html` — *Enfermería Técnica* (`.ct-banner4`, `.ct-process-grid2` con 3 módulos, pestañas de perfil/competencias, acordeón 6 semestres + botón `Horario` y `.ct-testimonial-carousel8`).
  * `pages/mecatronica-automotriz.html` — *Mecatrónica Automotriz* (`.ct-banner4`, `.ct-process-grid2` 2×2 con 4 módulos, pestañas de perfil/competencias, acordeón 6 semestres + botón `Horario` y `.ct-testimonial-carousel8`).
  * `pages/industrias-de-alimentos-y-bebidas.html` — *Industrias de Alimentos y Bebidas* (`.ct-banner4`, `.ct-process-grid2` 2×2 con 4 módulos, pestañas de perfil/competencias, acordeón 6 semestres + botón `Horario` y `.ct-testimonial-carousel8`).
  * `pages/produccion-agropecuaria.html` — *Producción Agropecuaria* (`.ct-banner4`, `.ct-process-grid2` 2×2 con 4 módulos, pestañas de perfil/competencias, acordeón 6 semestres + botón `Horario` y `.ct-testimonial-carousel8`).
  * `pages/documentos-de-gestion.html` — *Documentos de Gestión* (Menú *Transparencia*: 5 botones `.ct-btn-doc` enlazados a PEI, MPA, Reglamento Interno, MPP y PAT sobre banda inferior `team-bg-section.png`).
  * `pages/estadisticas.html` — *Estadísticas* (Menú *Transparencia*: cajas `.ct-fancy-box-layout1.style2` y tablas `.stats-table` de Ingresantes, Matriculados y Egresados sobre banda inferior `team-bg-section.png`).
  * `pages/inversiones-y-recursos-economicos.html` — *Inversiones y Recursos Económicos* (Menú *Transparencia*: encabezados `.ct-sub-line-right` de Donaciones, Inversiones y reinversiones y Obras de infraestructura sobre banda inferior `team-bg-section.png`).
  * `pages/libro-de-reclamaciones.html` — *Libro de reclamaciones* (Menú *Transparencia*: definición de reclamo/queja según Ley N° 29571, horario de atención y correo electrónico institucional sobre banda inferior `team-bg-section.png`).
  * `pages/licenciamiento.html` — *Licenciamiento* (Menú *Transparencia*: insignia institucional, declaración de licenciamiento de los 5 programas y botón `.ct-btn-doc` a la RM N° 371-2025-MINEDU).
  * `pages/tramites.html` — *Tupa* (Menú *Tramite*: Texto Único de Procedimientos Administrativos y botón `.ct-btn-doc` al PDF `TUPA.pdf` sobre banda inferior `team-bg-section.png`).
  * `pages/contacto.html` — *Contáctanos* (fondo `bg-section-contact.jpg`, `.svg-right`, título `Contáctenos` en `#122ABA`, 3 tarjetas `.ct-fancy-box-layout1.style1` sobre `#EDF2FAB3` con Flaticon y mapa Google Maps full-width).
  * `pages/biblioteca.html` — *Biblioteca* (Menú *Servicios*: encabezado `Biblioteca / Virtual`, divisor azul `#0F67F6`, 2 tarjetas `.ct-fancy-box-layout5` superpuestas con `-mt-[86px]` hacia `Biblioteca IES HUANTA` y `Biblioteca DREA` sobre `team-bg-section.png`).
  * `pages/servicios-complementarios.html` — *Servicios complementarios* (Menú *Servicios*: encabezado centrado, grilla 2×2 con `.ct-sub-line-right`, cajas `.ct-fancy-box-layout1.style2` y banda inferior `team-bg-section.png`).
  * `pages/bolsa-laboral.html` — *Bolsa Laboral* (Menú *Servicios*: encabezado `Bolsa / Laboral`, divisor azul `#0F67F6`, tarjeta `.ct-fancy-box-layout5` full-width superpuesta con `-mt-[86px]` hacia `bolsalaboral2024.iestphuanta.edu.pe` sobre `team-bg-section.png`).
  * `pages/links-institucionales.html` — *Links Institucionales* (Menú *Otras páginas*: 4 logos oficiales de Sistemas del MINEDU y 5 botones `.ct-btn-doc` de Sistemas Institucionales).
  * `pages/noticias.html` — *Noticias* (Menú *Otras páginas*: encabezado `Noticias / IES – HUANTA`, divisor `#0F67F6` y grilla 4 columnas `.ct-blog-card` con tarjetas diagonales e imágenes oficiales locales sin superposición de texto).
  * *(Estandarizadas con `#ct-pagetitle`, `flaticon.css` y favicon local `/assets/logo.png`: `carreras.html`, `transparencia.html`, `servicios.html`, `galeria.html`, `eventos.html`; pendientes solo si se requiere réplica visual adicional)*

---

## 5. Metodología de Réplica Visual de Alta Fidelidad (Guía de Handoff para Agentes)

Esta sección documenta el flujo exacto utilizado para replicar cada módulo o página sin improvisar medidas ni perder fidelidad, pensado para continuar el desarrollo en otro equipo con Antigravity (AG):

### Flujo de Trabajo Paso a Paso

1. **Captura de Referencia Full-Size (lado del usuario)**:
   * En Chrome sobre `https://iesphuanta.edu.pe/<ruta>/`, abrir DevTools (`F12`) → paleta de comandos (`Ctrl + Shift + P`) → ejecutar **`Capture full size screenshot`**.
   * Enviar la captura completa (y capturas adicionales de estados `:hover` o interactivos si aplican). Esto fija la referencia visual exacta de espaciados, proporciones, alineación y colores.

2. **Inspección y Extracción del Sitio Oficial (lado del agente)**:
   * **Si Chrome DevTools MCP está conectado**: inspeccionar estilos computados (`getComputedStyle`), dimensiones y estados en vivo.
   * **Si DevTools MCP no está disponible (extracción directa por CLI/PowerShell)**:
     * Descargar el HTML de la página oficial (`Invoke-WebRequest -Uri "https://iesphuanta.edu.pe/<ruta>/" -UseBasicParsing`) para obtener la estructura exacta, textos, URLs de imágenes/PDFs y los IDs de clases `ct-*` / `elementor-element-*`.
     * Descargar las hojas de estilo reales:
       * `https://iesphuanta.edu.pe/wp-content/themes/itfirm/assets/css/theme.css` (para estilos de widgets `.ct-fancy-box-*`, `.ct-banner*`, `.ct-tabs*`, `.ct-pricing-*`, `.ct-gallery-*`, `.ct-testimonial-*`, `#ct-pagetitle`, `.ct-contact-info*`).
       * `https://iesphuanta.edu.pe/wp-content/uploads/elementor/css/post-<ID>.css` (referenciado en el HTML de la página; contiene márgenes negativos exactos, paddings, tamaños de fuente por breakpoint, anchos de columna y URLs de fondos).
     * **Decodificación de correos protegidos por Cloudflare**: si el HTML contiene `<a class="__cf_email__" data-cfemail="<hex>">`, decodificar con XOR tomando el primer byte hexadecimal como clave para recuperar los correos institucionales reales.
     * **Descarga local de recursos clave**: guardar fondos de sección, overlays (`overlay-shape*.png`), tramas (`h2-shape2.png`, `counter-dots.png`), fotos institucionales y organigramas en `assets/images/`, manteniendo siempre un atributo `onerror` o ruta de respaldo limpia.

3. **Implementación Modular y Reutilización en `IESPH-VANILLA`**:
   * **Reutilizar clases existentes en `src/input.css`** antes de crear nuevas:
     * `#ct-pagetitle` y `.ct-breadcrumb` para cabeceras de páginas internas.
     * `.ct-sub-line-right` / `.ct-sub-line-right-blue` para subtítulos con línea lateral.
     * `.ct-service-sub-pill` para píldoras blancas con sombra.
     * `.ct-info-box2.style1` y `.ct-contact-info1.style2` para bloques de teléfono/correo/dirección.
     * `.ct-gallery-carousel1.style1` para tarjetas de galería con marco blanco.
   * **Reutilizar componentes HTML** mediante `<div data-include="/components/<nombre>.html"></div>` (usando rutas raíz `/assets/...` y `/components/...` para que funcionen desde `/` y desde `/pages/*.html`). Si una página interna requiere ocultar solo el encabezado del componente (como en `pages/vision-mision-valores.html`), usar una clase modificadora en `<body>` (ej. `body.page-mision-vision`).
   * **Actualizar `components/navbar.html`** (tanto en el menú de escritorio como en el menú móvil) cada vez que se cree una página nueva en `pages/`.
   * **Regla Canónica Obligatoria**: reemplazar cualquier ocurrencia heredada de `"Tecnológico"` o `"IESTP"` en los textos del WordPress original por **"Instituto de Educación Superior Público “Huanta” (IESPH)"**.

4. **Reglas Técnicas Críticas (Soluciones a Problemas ya Resueltos)**:
   * **Evitar colapso de márgenes (`margin collapsing`)**: cuando una tarjeta o contenedor use margen negativo superior (`-mt-[118px]`, `-mt-[75px]`) para montarse sobre la sección anterior, la `<section>` contenedora DEBE tener `flow-root` (`display: flow-root`), de lo contrario arrastrará su propio fondo hacia arriba.
   * **Header fijo al hacer scroll**: `<div data-include="components/navbar.html"></div>` rompe `position: sticky` de `<header id="main-header">`. Por ello `js/app.js` conmuta `#main-header` a `fixed top-0 left-0 right-0 shadow-lg` usando `#header-spacer` al superar la altura de la barra superior.
   * **Carruseles sin parpadeos ni saltos de altura**: nunca alternar `display: none` (`hidden`) entre slides de distinta altura. Usar un contenedor Grid (`display: grid; grid-template-columns: 1fr;`) donde todos los slides compartan `grid-area: 1 / 1` y alternen `opacity` + `visibility` (`.is-active` / `.is-hidden`), como en `.ct-testimonial-stage` y `.local-gallery-stage`.
   * **Contadores numéricos animados**: todo número animado (`39`, `3000`, `50`, `5`, `3`) debe iniciar en `0` con clase `counter-val` y atributo `data-target="<valor>"`; `initCounters()` en `js/app.js` observa cada elemento individualmente con `IntersectionObserver` usando `requestAnimationFrame` (`easeOutCubic`).
   * **Cursor seguidor `.ct-cursor` (`DRAG`)**: para habilitar el círculo `DRAG` en un carrusel, basta añadir `data-cursor-label="DRAG"` al contenedor. `initCustomCursor()` en `js/app.js` ya resuelve mediante delegación (`el.closest(...)`) el bug del sitio oficial donde el puntero perdía el estado al pasar por los puntos de paginación.

5. **Compilación y Verificación Obligatoria**:
   * Ejecutar **`npm run build:css`** después de cualquier edición en HTML o `src/input.css` para compilar `css/styles.css` con Tailwind CSS v4.
   * Verificar que los nuevos selectores/utilidades estén presentes en `css/styles.css`.
   * Probar localmente con `npm start` (`http://localhost:3000`) usando recarga forzada (`Ctrl + Shift + R`) para evitar caché del navegador.
   * Para generar el paquete final de producción en `/dist` (con `data-include` inyectado estáticamente), ejecutar `npm run build` y probar con `npm run serve:dist`.

---

## 6. Estructura de Carpetas del Repositorio Vanilla

```text
IESPH-VANILLA/
├── assets/                  # Logotipos e imágenes oficiales descargadas localmente
│   ├── logo.png
│   └── images/              # Fondos (h2-bg-*, h3-bg-*, pagetitle-bg), overlays, fotos
├── components/              # Fragmentos HTML modulares activos (Navbar, Hero, Nosotros, etc.)
│   ├── navbar.html
│   ├── hero.html
│   ├── nosotros.html
│   ├── estadisticas.html
│   ├── servicios.html
│   ├── mision-vision.html
│   ├── servicios-internos.html
│   ├── galeria.html
│   ├── testimonios.html
│   └── footer.html
├── css/
│   ├── flaticon.css         # Iconos Flaticon ITFirm
│   ├── flaticon2.css        # Iconos Flaticon adicionales
│   └── styles.css           # Salida compilada y minificada de Tailwind CSS v4
├── fonts/                   # Fuentes web de Flaticon (.woff2, .woff, .ttf)
├── js/
│   └── app.js               # Cargador modular, sticky header, sliders, modal, contadores, cursor
├── pages/                   # Páginas internas independientes
│   ├── nosotros.html        # Presentación (completada)
│   ├── vision-mision-valores.html (completada)
│   ├── organizacion-institucional.html (completada)
│   ├── plana-jerarquica.html (completada)
│   ├── plana-docente.html   (completada)
│   ├── local.html           (completada)
│   ├── admision.html        (completada)
│   ├── matricula.html       (completada)
│   ├── becas-y-creditos.html (completada)
│   ├── diseno-y-programacion-web.html (completada)
│   ├── enfermeria-tecnica.html (completada)
│   ├── mecatronica-automotriz.html (completada)
│   ├── industrias-de-alimentos-y-bebidas.html (completada)
│   ├── produccion-agropecuaria.html (completada)
│   ├── documentos-de-gestion.html (completada)
│   ├── estadisticas.html (completada)
│   ├── inversiones-y-recursos-economicos.html (completada)
│   ├── libro-de-reclamaciones.html (completada)
│   ├── licenciamiento.html (completada)
│   ├── tramites.html        (completada — Tupa)
│   ├── contacto.html        (completada)
│   ├── biblioteca.html      (completada)
│   ├── servicios-complementarios.html (completada)
│   ├── bolsa-laboral.html   (completada)
│   ├── links-institucionales.html (completada)
│   ├── noticias.html        (completada)
│   └── (pendientes por alinear: carreras, servicios, transparencia, eventos, galeria)
├── scripts/
│   ├── build.js             # Compilador, inyector de componentes y minificador para /dist
│   ├── dev.js               # Lanzador combinado de servidor web local + Tailwind --watch
│   ├── server.js            # Servidor HTTP local para desarrollo y /dist
│   └── validate.js          # Validación automática de enlaces, includes, assets y dist/
├── src/
│   ├── input.css            # Entrada Tailwind v4 (@theme + @import de parciales)
│   └── styles/              # Parciales modulares (base, home-hero-services, home-sections, layout-and-pages, careers-and-modules)
├── robots.txt               # Reglas de rastreo SEO
├── sitemap.xml              # Mapa de URLs públicas del portal
├── index.html               # Landing page principal
└── package.json             # Scripts (start, serve:dist, dev, build, build:css, test)
```

---

## 7. Comandos Operativos del Repositorio

* **Modo Desarrollo Completo (Servidor Web + Watch CSS)**:
  ```bash
  npm run dev
  # Levanta http://localhost:3000 junto con compilación continua Tailwind v4 (--watch)
  ```
* **Iniciar Solo Servidor Local**:
  ```bash
  npm start
  # Servidor disponible en http://localhost:3000
  ```
* **Compilación de Estilos (Solo Watch CSS)**:
  ```bash
  npm run dev:css
  # Compila Tailwind v4 en vivo desde src/input.css a css/styles.css
  ```
* **Compilación Rápida de CSS (Tras cada cambio puntual)**:
  ```bash
  npm run build:css
  # Compila y minifica src/input.css -> css/styles.css
  ```
* **Compilación para Producción**:
  ```bash
  npm run build
  # Genera la versión minificada y optimizada en /dist
  ```
