# GTA VI — Panel Táctico 100%

Panel interactivo y guía táctica offline-first para completar el **100% oficial** y coleccionismo avanzado de *Grand Theft Auto VI* en Leonida, sin spoilers iniciales (arranca en 0% local).

🌐 **Demo en vivo:** https://varokaballa.github.io/gta6-panel/

## Arquitectura modular (Zero-Build)

Funciona directamente con archivos estáticos sin Webpack, Vite ni paso de compilación:

- `index.html` — Estructura principal, barra de filtros tácticos, mapa persistente y modales.
- `styles/` — `tailwind-compiled.css` (CSS compilado estático) y `panel.css` (tema oscuro/claro, tipografía adaptable y componentes tácticos).
- `data/` — Datasets modulares: `core-100.js`, `activities.js`, `collectibles.js` y `guides-achievements.js`.
- `metaforge-pins.js` y `metaforge-media.js` — Base local de 9.660 pines y recursos visuales de MetaForge.
- `src/` — Lógica modular en scripts clásicos compatibles con `file://` y GitHub Pages:
  - `state.js` — Persistencia `userDelta`, copias automáticas y cronómetro de sesión (`sessionStorage`).
  - `metrics.js` — Cálculo de 100% estricto vs. margen, auto-logros (39/55) y planificador de rutas.
  - `ui-shared.js`, `renderers.js`, `database.js` — Renderizado de secciones, fichas y comparador de vehículos/armas.
  - `map-hd.js` — Mapa Real HD de Leonida (tiles `gtadb.org`, 60 FPS en Canvas, filtros sincronizados y pines propios).
  - `modals.js`, `app.js` — Paleta `Ctrl+K`, Modo Copiloto, Directorio de Códigos, Tarjeta PNG, guardados y registro PWA.
- `sw.js`, `manifest.webmanifest`, `icon.svg` — Soporte PWA instalable y caché offline (estrategia *network-first* para recursos del mismo origen).

## Funciones principales

- **100% Oficial Estricto vs. Margen:** Desglose de los 35 bloques oficiales, alertas de bugs conocidos y objetivos perdibles.
- **Mapa Real HD (9.660 pines):** Zoom suave, capa nocturna, ruta automática más corta, búsqueda instantánea y pines personalizados.
- **Paleta rápida (`Ctrl+K` / `⌘K`):** Salta a cualquier objetivo, código de caja fuerte o pestaña al instante (`/` buscar, `1–9/0` pestañas, `C` códigos, `M` mapa, `Ctrl+Z` deshacer).
- **Speedrun & Cronómetro de Sesión:** Recomendación *"Siguiente Mejor Acción"*, tandas de `30 min` / `1 h` / `2 h`, temporizador en vivo con aviso de tiempo cumplido y contador de ritmo (`✓ N en sesión`).
- **Backups indestructibles y PWA Offline:** Auto-guardado en `localStorage` + `IndexedDB`, archivo local sincronizado (File System Access API), export/import `.json`, enlace `#save=...` PC ↔ móvil y modo offline tras la primera visita vía HTTPS.

## Cómo probar en local

### Opción 1 — Servidor HTTP local (recomendado para probar PWA y Service Worker)

```bash
python3 -m http.server 8080
```

Abre `http://localhost:8080/` en tu navegador.

### Opción 2 — Directo desde archivo local (`file://`)

Abre `index.html` directamente con doble clic en Chrome, Edge, Firefox o Safari. Todo el panel, el mapa y el guardado local funcionan sin servidor (el registro de `sw.js` se omite de forma segura en `file://`).
