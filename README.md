# 🏛️ IESPH - Portal Web Institucional

> Plataforma web oficial, moderna, interactiva y modular del **Instituto de Educación Superior Público “Huanta” (IESPH)** (Ayacucho, Perú). Desarrollada con estándares web modernos, arquitectura modular ligera en Vanilla JavaScript y diseño con Tailwind CSS v4.

---

## Tabla de Contenidos

1. [Descripción General](#-descripción-general)
2. [Características Principales](#-características-principales)
3. [Stack Tecnológico](#-stack-tecnológico)
4. [Estructura del Proyecto](#-estructura-del-proyecto)
5. [Requisitos Previos](#-requisitos-previos)
6. [Instalación y Puesta en Marcha](#-instalación-y-puesta-en-marcha)
7. [Scripts Disponibles](#-scripts-disponibles)
8. [Arquitectura Modular (`data-include`)](#-arquitectura-modular-data-include)
9. [Sistema de Diseño y Paleta Institucional](#-sistema-de-diseño-y-paleta-institucional)
10. [Rutas y Páginas (`pages/`)](#-rutas-y-páginas-pages)
11. [Buenas Prácticas para Colaboradores](#-buenas-prácticas-para-colaboradores)

---

## Descripción General

El **IESP Huanta** es una institución de educación superior licenciada por el MINEDU con más de 39 años formando profesionales técnicos de vanguardia en la región de Ayacucho.

Este proyecto reconstruye y moderniza la presencia digital del instituto, optimizando el rendimiento, la accesibilidad, la experiencia móvil y la modularidad del código fuente sin sobrecargar el proyecto con frameworks pesados de frontend.

---

## Características Principales

* **Carga Modular de Componentes:** Inyección asíncrona de cabecera, pie de página y secciones reutilizables mediante atributos declarativos `data-include`.
* **Hero Slider Dinámico:** Banner interactivo tipo carrusel con transiciones suaves, indicadores, navegación manual y temporizador automático.
* **Pestañas Interactivas:** Conmutador dinámico para Misión, Visión y Valores institucionales.
* **Modal de Video Institucional:** Reproductor de video accesible con control de teclado (`Esc`) y cierre por clic fuera de foco.
* **Galería con Lightbox:** Visor fotográfico interactivo para instalaciones, laboratorios y eventos.
* **Contadores Numéricos Animados:** Cifras institucionales animadas mediante `IntersectionObserver` al hacer scroll.
* **Navegación Fluida y Adaptable:** Barra superior de contacto rápido, navbar con menús desplegables para carreras y menú responsivo para dispositivos móviles.
* **Servidor HTTP Local Incluido:** Servidor nativo en Node.js que resuelve rutas estáticas con soporte para tipos MIME y seguridad ante *path traversal*.

---

## Stack Tecnológico

| Capa | Tecnología | Descripción |
| :--- | :--- | :--- |
| **Estructura** | HTML5 Semántico | Maquetación limpia, accesible y optimizada para SEO. |
| **Estilos** | Tailwind CSS v4 (`@tailwindcss/cli`) | Utilidades modernas compiladas en tiempo real. |
| **Lógica** | Vanilla JavaScript (ES6+) | Sin librerías pesadas (React, Vue, jQuery). Carga ágil y nativa. |
| **Iconografía** | Font Awesome 6.5.1 | Iconos vectoriales para navegación y elementos de interfaz. |
| **Tipografía** | Google Fonts (*Poppins* & *Nunito*) | Jerarquía visual moderna y legible. |
| **Entorno Local** | Node.js (`http`, `fs`, `path`) | Servidor web nativo ligero sin dependencias externas complejas. |

---

## Estructura del Proyecto

```text
IESPH-VANILLA/
├── assets/                  # Logotipos e imágenes oficiales locales
│   ├── logo.png             # Logo oficial del IESPH
│   └── images/              # Fondos, fotos institucionales, programas y noticias
├── components/              # 10 módulos HTML reutilizables activos
│   ├── navbar.html          # Barra superior y cabecera principal sticky
│   ├── hero.html            # Slider principal + 5 tarjetas + enlaces MINEDU
│   ├── nosotros.html        # Reseña institucional y banner 39 años
│   ├── estadisticas.html    # Video CTA y 4 contadores animados
│   ├── servicios.html       # 4 servicios destacados
│   ├── mision-vision.html   # Misión, visión y valores (pestañas)
│   ├── servicios-internos.html # Laboratorios, biblioteca y red telemática
│   ├── galeria.html         # Galería de acontecimientos y lightbox
│   ├── testimonios.html     # Carrusel de testimonios
│   └── footer.html          # Pie de página institucional y botón scroll-top
├── css/                     # Hojas de estilo
│   ├── flaticon.css         # Iconografía local Flaticon ITFirm
│   ├── flaticon2.css        # Iconografía local Flaticon adicional
│   └── styles.css           # CSS compilado y minificado por Tailwind CSS v4
├── fonts/                   # Fuentes web Flaticon (.woff2, .woff, .ttf)
├── js/                      # Lógica JavaScript
│   └── app.js               # Cargador modular, sticky header, sliders, modales y contadores
├── pages/                   # Páginas secundarias independientes
├── scripts/
│   ├── build.js             # Compilador para /dist (inyecta includes, CSS/JS y fonts/)
│   ├── server.js            # Servidor local HTTP nativo en Node.js
│   └── validate.js          # Validación automática de includes, enlaces, assets y dist/
├── src/
│   └── input.css            # Entrada principal de Tailwind v4 y clases oficiales
├── index.html               # Página de inicio (Landing Page principal)
├── AGENTS.md                # Contexto técnico, paleta oficial y guía de réplica
├── package.json             # Scripts de compilación, validación y dependencias
└── README.md                # Documentación del proyecto
```

---

## Requisitos Previos

### Opción 1: Servidor local nativo
* **Live Server** en tu IDE preferido.

### Opción 2: Servidor local nativo en Node.js
* **Node.js** (versión 18.0.0 o superior).
* **NPM** (gestor de paquetes de Node.js).


---

## Instalación y Puesta en Marcha

1. **Clonar o descargar el repositorio:**
   ```bash
   git clone https://github.com/ANONIMO432HZ/IESPH-VANILLA.git
   cd IESPH-VANILLA
   ```

2. **Instalar dependencias de desarrollo (Tailwind CSS):**
   ```bash
   npm install
   ```

3. **Compilar Tailwind CSS:**
   * En modo desarrollo (escucha continua de cambios):
     ```bash
     npm run dev
     ```
   * En modo producción (minificado para despliegue):
     ```bash
     npm run build
     ```

4. **Iniciar el servidor local:**
   En otra terminal, ejecuta:
   ```bash
   npm start
   ```
   Abre tu navegador en: [http://localhost:3000](http://localhost:3000)

> **Nota sobre CORS:** Dado que el proyecto carga módulos usando `fetch()`, no abras el archivo `index.html` directamente haciendo doble clic (`file:///`). Debes usar `npm start` o extensiones como *Live Server* en VS Code.

---

## Scripts Disponibles

En el archivo `package.json` dispones de los siguientes comandos:

| Comando | Acción |
| :--- | :--- |
| `npm start` | Inicia el servidor local (`scripts/server.js`) en [http://localhost:3000](http://localhost:3000). |
| `npm run dev` | Levanta simultáneamente el servidor web (`http://localhost:3000`) y el observador Tailwind CSS (`--watch`) vía `scripts/dev.js`. |
| `npm run dev:css` | Compila Tailwind CSS hacia `css/styles.css` en modo `--watch`. |
| `npm run build:css` | Compila y minifica únicamente `src/input.css` hacia `css/styles.css`. |
| `npm run build` | **Compilación para producción (`scripts/build.js`):** inyecta componentes estáticamente, genera `dist/css/bundle.min.css`, `dist/js/bundle.min.js`, copia `assets/` y `fonts/`, y minifica los HTML. |
| `npm run serve:dist` | Levanta el servidor local sirviendo `dist/` en el puerto 8080. |
| `npm test` | Ejecuta `scripts/validate.js` para verificar `data-include`, enlaces, assets y fuentes. |

---

## Arquitectura Modular (`data-include`)

El núcleo de la modularidad reside en `js/app.js`. Cada archivo HTML puede declarar contenedores con el atributo `data-include`:

```html
<!-- Ejemplo en cualquier página -->
<div data-include="/components/navbar.html"></div>

<main>
    <!-- Contenido específico de la página -->
</main>

<div data-include="/components/footer.html"></div>
```

Cuando el documento carga, `app.js` realiza las peticiones asíncronas para inyectar el HTML de los componentes correspondientes y posteriormente inicializa los listeners y componentes interactivos (slider, contadores, lightbox, etc.).

---

## 🎨 Sistema de Diseño y Paleta Institucional

Definida en `src/input.css` siguiendo la identidad visual del instituto:

* **Púrpura Institucional (`--color-brand-purple`):** `#7114ef`
* **Azul Tecnológico (`--color-brand-blue`):** `#1475f7`
* **Cian Acento (`--color-brand-cyan`):** `#08d9ff`
* **Fondo Oscuro (`--color-brand-dark`):** `#0b1120`

### Utilidades clave implementadas
* `.bg-gradient-brand`: Gradiente de púrpura a azul a 135°.
* `.text-gradient-brand`: Texto con gradiente y soporte multiplataforma.
* `.shadow-brand` / `.shadow-brand-hover`: Sombras luminosas en tonos púrpuras.
* `.card-fancy-overlay`: Efecto hover con deslizamiento vertical de fondo para tarjetas de servicios.

---

## 📄 Rutas y Páginas (`pages/`)

Las páginas dentro de la carpeta `pages/` representan las secciones extendidas del portal institucional:

1. **Admisión (`pages/admision.html`):** Requisitos, fechas clave, vacantes por programa, pagos y pasos de postulación.
2. **Carreras (`pages/carreras.html`):** Detalle de los 5 programas de estudio:
   * Diseño y Programación Web
   * Enfermería Técnica
   * Mecatrónica Automotriz
   * Producción Agropecuaria
   * Industrias Alimentarias
3. **Nosotros (`pages/nosotros.html`):** Reseña histórica, organigrama, plana directiva y licenciamiento.
4. **Servicios (`pages/servicios.html`):** Centro de cómputo, biblioteca física y virtual, tópicos de salud y bienestar.
5. **Trámites (`pages/tramites.html`):** Mesa de partes virtual, solicitud de certificados, convalidaciones y formatos FUT.
6. **Transparencia (`pages/transparencia.html`):** Documentos de gestión institucional (PEI, PCI, RI, balances).

---

## 📚 Documentación Técnica Detallada

Para profundizar en el diseño del sistema, auditoría de componentes y estándares de desarrollo:

* 📖 **[Arquitectura de Componentes y Registro de Depuración](docs/componentes.md)**: Catálogo exhaustivo de componentes activos, registro forense de archivos depurados (`banner.html`, `slider.html`, `card-carrera.html`, etc.) y guía de escalabilidad futura.
* 📖 **[Centro de Documentación](docs/README.md)**: Índice general de especificaciones técnicas del proyecto.

---

*IESP Huanta - Formando profesionales técnicos líderes para el desarrollo del Perú.*
