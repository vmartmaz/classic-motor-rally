# I Rally & Concentración Histórica Classic Motor (DIW-T1)

Aplicación web frontend desarrollada en **Angular** para la **Asociación Classic Motor Club**, diseñada para presentar el evento *I Rally & Concentración Histórica Classic Motor* (19 de diciembre de 2026 · Sierra de Guadarrama, Madrid), consultar el catálogo de vehículos históricos, explorar el itinerario oficial de etapas, tramitar pre-inscripciones y revisar la guía de estilo viva del sistema de diseño.

## Pila técnica y decisiones de arquitectura

- **Angular 100% Standalone Components** (sin `NgModule`), control flow moderno (`@if`, `@for`) y enrutado declarativo mediante `provideRouter`.
- **Estado reactivo con Signals** (`signal`, `computed`, `asReadonly`) en `VehiculosService` y componentes interactivos.
- **CSS3 propio y SCSS modular (`@use`)**: sin frameworks CSS (ni Bootstrap ni Tailwind). Maquetación íntegramente basada en **CSS Grid** y **Flexbox**.
- **Tokens centralizados**: todos los colores, tipografías (`Playfair Display`, `DM Sans`, `JetBrains Mono`), espaciados y breakpoints centralizados en `src/styles/_variables.scss`.
- **Metodología BEM estricta** y límite máximo de **3 niveles de anidamiento** en todos los archivos SCSS.
- **Estrategia Mobile-First**: base a `375px` con escalado progresivo mediante `@media (min-width: 768px)` y `@media (min-width: 1440px)`.
- **HTML5 semántico y accesibilidad WCAG**: landmarks nativos (`header`, `nav`, `main`, `section`, `article`, `footer`), `<html lang="es">`, atributo `alt` descriptivo en todas las imágenes, `title` en `<iframe>`, navegación por teclado y foco visible `:focus-visible`.

## Vistas principales

- `/` — **Inicio:** Hero editorial con datos técnicos clave, vehículos destacados cargados desde `VehiculosService` y punto de encuentro con mapa interactivo de OpenStreetMap.
- `/catalogo` — **Catálogo interactivo:** Filtrado en tiempo real por texto/dorsal, categoría y década mediante Signals, más diálogo accesible (`role="dialog"`, `Escape`) de ficha técnica detallada.
- `/itinerario` — **Itinerario oficial:** Cronograma de 7 hitos horarios y carta topográfica SVG interactiva con 5 puntos de control accesibles por teclado.
- `/inscripcion` — **Formulario de inscripción:** Formulario reactivo (`ReactiveFormsModule` + `FormBuilder`) en dos `<fieldset>` semánticos con validaciones accesibles (`aria-invalid`, `aria-describedby`) y generación de resguardo oficial.
- `/guia-estilo` — **Guía de Estilo interactiva:** Muestras de color con copiado de HEX, jerarquía tipográfica, matriz de botones en todos sus estados y componentes base en vivo.

## Ejecución en local

Requisitos previos: **Node.js LTS** y **npm**.

```bash
# 1. Acceder a la carpeta del proyecto Angular e instalar dependencias
cd classic-motor-rally
npm install

# 2. Arrancar servidor de desarrollo (http://localhost:4200)
npm start

# 3. Compilar para producción
npx ng build

# 4. Ejecutar pruebas unitarias
npx ng test --watch=false
```

## Despliegue SPA en producción

El proyecto incluye reglas de reescritura hacia `/index.html` para evitar errores `404` al recargar rutas internas como `/guia-estilo` o `/catalogo`:

- **Vercel:** `vercel.json` en la raíz de `classic-motor-rally/` (configurar `Root Directory: classic-motor-rally`).
- **Netlify:** `public/_redirects` (`/* /index.html 200`), copiado automáticamente al bundle de salida.

## Enlaces del proyecto

- **Repositorio público:** https://github.com/vmartmaz/classic-motor-rally
- **Aplicación desplegada en producción:** https://classic-motor-rally-peach.vercel.app

## Declaración del uso de herramientas de apoyo e Inteligencia Artificial

En cumplimiento de los principios de transparencia académica, se detalla el uso de herramientas de apoyo durante el desarrollo:

- **Herramientas consultadas:**
  - **Gemini:** planificación de la arquitectura del proyecto, definición del sistema de diseño, redacción de contenidos editoriales/JSON del evento y auditoría de requisitos técnicos.
  - **Antigravity:** asistencia en la generación iterativa de componentes Angular standalone, maquetación SCSS modular bajo metodología BEM, elaboración de recursos vectoriales SVG locales y pruebas de compilación.
- **Áreas asistidas:** diseño de tokens centralizados en `src/styles/_variables.scss`, maquetación BEM Mobile-First, estructura reactiva basada en Signals y configuración de validaciones accesibles en el formulario reactivo.
- **Validaciones realizadas por el alumno:** comprobación manual en navegador a `375px`, `768px` y `1440px`, revisión de accesibilidad y navegación con teclado (`:focus-visible`), auditoría de niveles de anidamiento SCSS (`<= 3`) y verificación de compilación limpia mediante `ng build` y `ng test`.

> «El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».
