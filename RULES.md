# Reglas Técnicas Obligatorias — I Rally & Concentración Histórica Classic Motor

Este documento define las normas arquitectónicas, de estilo y de accesibilidad de obligado cumplimiento en todo el proyecto **Classic Motor Rally** (Asociación Classic Motor Club).

## 1. Arquitectura Angular
- **100% Standalone Components**: Prohibido el uso de `NgModule`. Todos los componentes, directivas y pipes deben ser `standalone`.
- **Control Flow moderno**: Usar exclusivamente la sintaxis nativa `@if`, `@else`, `@for` (con `track`) y `@switch`. Prohibidas las directivas estructurales heredadas (`*ngIf`, `*ngFor`, `*ngSwitch`).
- **Enrutado moderno**: Configurar las rutas mediante `provideRouter` en `app.config.ts` y `app.routes.ts`.

## 2. CSS3 y SCSS Modular
- **Sin frameworks CSS**: Estrictamente prohibido el uso de Bootstrap, Tailwind CSS, Angular Material u otros frameworks CSS externos.
- **Layout moderno**: Usar exclusivamente CSS3 propio basado en **Flexbox** y **CSS Grid** con SCSS modular (`@use` / `@forward`, evitando `@import`).
- **Tokens centralizados**: Todos los colores, tipografías, espaciados, radios, sombras y breakpoints deben estar centralizados en `src/styles/_variables.scss`. Prohibido introducir valores mágicos dispersos en los componentes.

## 3. Metodología BEM y Anidamiento
- **BEM estricto**: Todas las clases CSS deben seguir la convención `.bloque`, `.bloque__elemento` y `.bloque--modificador`.
- **Máximo 3 niveles de anidamiento en SCSS**: Ninguna regla SCSS puede superar los 3 niveles de anidamiento (incluyendo pseudo-clases, pseudo-elementos y media queries). Mantener los selectores planos y legibles.

## 4. Diseño Responsive (Mobile-First)
- **Base móvil**: Diseñar partiendo de un viewport base de **375px** (`$bp-mobile: 375px`).
- **Media queries explícitas**: Escalar progresivamente utilizando únicamente breakpoints ascendentes en:
  - `@media (min-width: 768px)` (`@mixin tablet`)
  - `@media (min-width: 1440px)` (`@mixin desktop`)

## 5. HTML5 Semántico y Accesibilidad (A11y)
- **Semántica pura**: Utilizar correctamente etiquetas estructurales HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) y jerarquía lógica de encabezados (`<h1>` a `<h4>`, un único `<h1>` por página).
- **Idioma del documento**: Mantener `<html lang="es">` en `src/index.html`.
- **Imágenes accesibles**: Toda imagen informativa debe incluir un atributo `alt` descriptivo; los elementos SVG puramente decorativos deben llevar `aria-hidden="true"`.
- **Foco visible**: Todo elemento interactivo (enlaces, botones, controles de formulario) debe contar con un indicador de foco visible mediante `:focus-visible` usando el token `$color-focus`.
