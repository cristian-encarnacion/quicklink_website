# Changelog

Todos los cambios relevantes de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [versionado semántico](https://semver.org/lang/es/).

## [1.2.2] — 2026-12-06

### Añadido

- Workflow de despliegue automático a GitHub Pages.
- Workflow de integración continua para pull requests con `lint` y `build`.
- `README.md`, `LICENSE` y `CHANGELOG.md`.
- Soporte de rutas base para publicar el sitio en un subdirectorio.

### Cambiado

- Enlaces de descarga actualizados a QuickLink `v1.2.2`.
- Capturas e imágenes sociales usan rutas compatibles con el `base` de Vite.
- Dependencias de desarrollo fijadas a versiones exactas.

### Eliminado

- Dependencias sin uso: `@google/genai`, `express`, `dotenv`, `autoprefixer`, `esbuild`, `tsx`, `@types/express`, `@cloudflare/vite-plugin` y `wrangler`.
- Configuración de Cloudflare (`wrangler.jsonc`) y variables de entorno de AI Studio que ya no se usaban.
