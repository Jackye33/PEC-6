# GANAS — Cultural & Urban Explorer (Documentación del Proceso con IA)

Este repositorio contiene el desarrollo web multipágina de **GANAS** (`index.html`, `events.html`, `explore.html`, `profile.html`), una plataforma interactiva de exploración cultural y urbana en España asistida por Inteligencia Artificial.

---

## 1. Herramientas de IA utilizadas

* **Google Gemini:** utilizada como asistente principal de arquitectura frontend, generación de código HTML5 semántico, CSS3 modular/responsive, lógica interactiva en JavaScript (ES6+), integración de mapas con **Leaflet.js** y depuración de conflictos entre hojas de estilo y scripts.

---

## 2. Prompts principales empleados

A lo largo del desarrollo iterativo se emplearon prompts orientados a construir, refinar y depurar cada componente manteniendo estrictamente la identidad visual y las clases base del proyecto:

1. **Estandarización de estructura global y navegación:**
   > *"Estandariza el header, el footer y la navegación multipágina (`index.html`, `events.html`, `explore.html`, `profile.html`) manteniendo las clases CSS existentes, la paleta de colores (`#F15A24`, `#F8B313`, `#000000`, `#FFFFFF`) y las tipografías (`ROG Fonts`, `Inter`, `Asap Condensed`)."*
2. **Menú desplegable móvil estilo PEC 4 con efecto glassmorphism:**
   > *"Haz que el menú desplegable móvil mantenga el color naranja de la marca, se expanda a pantalla completa con efecto cristal esmerilado (`backdrop-filter`) y permita cerrarlo al tocar fuera o pulsar Escape."*
3. **Integración del mapa interactivo con Leaflet:**
   > *"Incluye en la página principal (`index.html`) el mapa interactivo con Leaflet mostrando pines numerados de los lugares destacados de Madrid y conecta los botones 'Direct.' y 'Ficha' de cada tarjeta."*
4. **Resolución de incidencias técnicas y optimización CSS:**
   > *"El mapa muestra 'API key required' y no carga el mapa base; corrígelo usando OpenStreetMap sin clave API y revisa `global.css` para eliminar reglas duplicadas y asegurar que el menú funcione en todas las páginas."*

---

## 3. Partes generadas con IA

* **Arquitectura JavaScript modular (`JS/global.js` y `JS/index.js`):**
  * Lógica universal del menú hamburguesa móvil, bloqueo de scroll (`body.menu-open`), cierre mediante tecla `Escape` o clic externo.
  * Inicialización del mapa **Leaflet.js** con teselas gratuitas de **OpenStreetMap**, creación de marcadores personalizados numerados (`L.divIcon`), popups informativos y sincronización entre las tarjetas de lugares, los botones **Direct.** (`map.flyTo`) y los enlaces **Ficha** hacia Wikipedia.
* **Optimización y depuración de `CSS/global.css` y `CSS/index.css`:**
  * Consolidación de media queries (`@media (max-width: 960px)`), animación de transformación del icono hamburguesa a **X**, diseño del menú móvil a pantalla completa (`100dvh`) con desenfoque (`backdrop-filter: blur(14px)`) y estilos para los pines del mapa.
* **Estandarización del marcado HTML (`<head>` y `<header>`):**
  * Ordenamiento de carga de dependencias (`leaflet.css`, `leaflet.js`, `global.js`, `index.js`) con atributo `defer` e incorporación de atributos de accesibilidad ARIA (`aria-expanded`, `aria-haspopup`, `aria-label`).

---

## 4. Cambios realizados manualmente

* **Identidad visual y activos gráficos:** Creación y selección del logotipo (`logo.ganas.svg`), iconografía personalizada en formato SVG (`eye.svg.svg`, `arrow.svg.svg`, `comment.svg.svg`, iconos de categorías) y optimización de fotografías locales en formato `.webp`.
* **Carga de fuentes locales:** Descarga, organización en `ASSETS/FONTS/` y vinculación de la tipografía local `ROGFonts-Regular.woff2`.
* **Curaduría de contenidos y estructura base:** Selección de los 6 puntos de interés cultural de Madrid, redacción de textos en español y definición del sistema de clases BEM-like original (`.header`, `.nav-pill`, `.explorer-grid`, `.place-card`, `.card-pill`, `.footer`).
* **Pruebas de integración y ajustes visuales:** Validación en servidor local, ajuste de proporciones (`aspect-ratio`, `rem`), revisión de rutas relativas (`../ASSETS/...`) y decisión de mantener las tarjetas estáticas en HTML frente al renderizado totalmente dinámico.

---

## 5. Comparación con el proyecto anterior

| Aspecto | Proyecto  Anterior | Proyecto Asistido con IA (Actual) |
| :--- | :--- | :--- |
| **Mapa de la Home** | Imagen estática (`madrid.svg.svg`) sin interacción ni zoom. | Mapa interactivo real con **Leaflet.js** y **OpenStreetMap**, pines numerados, popups y desplazamiento suave (`flyTo`) desde las tarjetas. |
| **Botones de las tarjetas** | Enlaces ancla estáticos (`#ficha-1`, `#direct-1`) sin funcionalidad real. | **Ficha** abre dinámicamente la página de Wikipedia de cada monumento; **Direct.** centra el mapa y abre su marcador. |
| **Menú móvil** | Desplegable básico limitado a la altura del contenido. | Menú a pantalla completa (`100dvh`) con efecto cristal esmerilado naranja (`backdrop-filter`), animación de cierre en **X** y soporte de accesibilidad ARIA. |
| **Arquitectura de código** | Estilos y scripts acoplados por página, con algunas reglas CSS duplicadas. | Separación limpia entre lógica global (`global.js` / `global.css`) y lógica específica por vista (`index.js` / `index.css`), eliminando duplicidades. |
| **Tiempo de desarrollo** | Alto en depuración de posicionamiento responsive e integración de librerías externas. | Reducción significativa del tiempo de implementación y depuración, permitiendo iterar rápidamente sobre mejoras UX y accesibilidad. |