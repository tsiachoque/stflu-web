# Proyecto: Sitio web de STFLU

STFLU es mi empresa de automatización con IA, con base en **Ibagué, Tolima (Colombia)**, para empresas de cualquier tamaño y sector
(contables, cartera, salud, comercio, servicios y muchas más).
Vendemos por resultados: asistentes de WhatsApp con IA, citas y recordatorios, software a la medida,
reportes automáticos, integraciones y páginas web. El cliente nunca administra nada.

## Objetivo del sitio
Mostrar cómo la automatización mejora cualquier negocio y llevar al visitante a **pedir una prueba por WhatsApp**.
Todo botón importante termina en WhatsApp: `https://wa.me/573008446583` (+57 300 844 6583).

## Stack
- HTML5 + CSS + **Bootstrap 5.3** (CDN) + JavaScript sin frameworks.
- Fuentes: Unbounded (títulos) y Manrope (texto), de Google Fonts.
- Publicación: **GitHub Pages** (gratis). Más adelante, Hostinger con dominio propio.
- Sin backend: los formularios arman un mensaje y abren WhatsApp.

## Identidad visual (futurista)
- Fondo verde petróleo `#04262b`, secundario `#073840`, líneas `#0f5560`.
- Texto `#e8fbf8`, texto suave `#9cc9c3`.
- Acentos: cian `#5fe3d0` y coral `#ff5a36` (botones principales). Verde WhatsApp `#25d366` solo para el botón de enviar.
- Estilo: cuadrículas tenues, brillos suaves, nodos conectados, bordes redondeados grandes, animaciones sutiles.
- Respeta `prefers-reduced-motion`. Nada de morados, ni neón sobre negro puro.

## Estructura
```
index.html          # página principal (una sola página con secciones)
css/estilos.css     # todos los estilos y animaciones
js/main.js          # menú, demo de chat, formulario a WhatsApp, activar animaciones
img/                # imágenes optimizadas (WebP o SVG)
docs/               # decisiones y pendientes
```

## Estado actual (30 de diciembre de 2026)
- **En vivo:** https://tsiachoque.github.io/stflu-web/ (repositorio `tsiachoque/stflu-web`). Subir a `main` publica solo, en 1 o 2 minutos.
- **Secciones, en orden:** `inicio`, `soluciones`, `ejemplos`, `trabajos`, `antes-despues`, `como-funciona`, `cobro`, `preguntas`, `contacto`.
- **`trabajos`:** dos trabajos reales, en uso y con permiso del cliente. Se muestran sin nombre ni logo; preguntar antes de ponerlos.
- **Animaciones** (CSS, activadas desde `js/main.js`):
  - `.revelar` / `.visible`: los bloques aparecen al entrar en pantalla y se repiten al volver.
  - `.recorrido` con `.espera` / `.corre`: los nodos de `trabajos` se encienden en ciclo de 7 s.
  - `#demo` con `.animar`: el chat empieza de nuevo al volver a la sección.
  - `.fondo`: cuadrícula y brillos en movimiento. En menos de 768px solo se mueve la cuadrícula.
- Sin JavaScript o con movimiento reducido, todo el contenido se debe ver igual.
- Si no se ven animaciones en Windows: activar Configuración > Accesibilidad > Efectos visuales > Efectos de animación.
- Pendientes y decisiones: `docs/pendientes.md`.

## Reglas
- Primero planear (modo plan) y esperar mi aprobación antes de cambios grandes.
- Ramas `feature/<nombre>`; nunca trabajar directo en `main`.
- Commits pequeños en español: `feat:`, `fix:`, `style:`, `docs:`, `chore:`.
- Mobile first: debe verse perfecto a 360px de ancho, sin scroll horizontal.
- Accesibilidad: contraste suficiente, `alt` en imágenes, botones de mínimo 44px, foco visible.
- **Nunca inventar testimonios, clientes, cifras ni logos de empresas.** Si algo es de ejemplo, se marca como ejemplo.
- Textos en español de Colombia, cercanos y sin tecnicismos.
- Explícame lo que hiciste de forma sencilla: estoy aprendiendo (SENA).

## Equipo de agentes (.claude/agents/)
- `disenador`: diseño visual futurista, estructura de secciones y experiencia de usuario.
- `frontend`: construye en HTML, CSS, Bootstrap y JavaScript.
- `contenido`: textos que venden, SEO y mensajes de WhatsApp.
- `revisor`: revisa responsive, accesibilidad, rendimiento y seguridad antes de publicar.
- `publicador`: GitHub, GitHub Pages y después dominio propio.

Orden normal: disenador → contenido → frontend → revisor → publicador.