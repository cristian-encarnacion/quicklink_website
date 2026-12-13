# Changelog

Todos los cambios relevantes de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [versionado semántico](https://semver.org/lang/es/).

## [Unreleased]

### Cambiado

- Versión de pnpm sincronizada a `12.26.0` en README y workflows de GitHub Actions.
- CI y despliegue instalan con `pnpm install --frozen-lockfile` para respetar `pnpm-lock.yaml`.
- `package.json` declara licencia MIT y el rango de Node.js coincide con el requerido por Vite.
- README: árbol de archivos actualizado con `pnpm-lock.yaml`.

### Eliminado

- `metadata.json`, residuo de AI Studio sin uso en el sitio.

## [1.3.0] — 2026-12-12

### Añadido

- Nuevo sistema de diseño *Obsidian / Alabaster* con acento azul cobalto eléctrico, tipografía **Outfit + DM Sans + JetBrains Mono** y retícula arquitectónica en el hero.
- Galería de capturas reales de **QuickLink v1.3.0** con vistas **Oscuro · ES** y **Claro · ES** ajustadas a su proporción original (`1920×1048`) sin recortes.
- Soporte bilingüe **ES / EN** y selector de tema **Oscuro / Claro** integrados en el encabezado (`Header`).
- Seis tarjetas de novedades para QuickLink v1.3.0 (categorías en barra lateral, vista tabular, búsqueda `Ctrl+K`, bilingüe/tema dual, archivo original intacto, compatibilidad sin FUSE 2 y actualización/limpieza).
- Sección de instalación en dos columnas con terminal dedicada y FAQ editorial en dos columnas.

### Cambiado

- Enlaces, nombres de paquetes y comandos de instalación actualizados a QuickLink `v1.3.0` (`RPM`, `DEB` y `AppImage`).
- Workflows de GitHub Actions (`deploy.yml` y `ci.yml`), `.gitignore` y documentación (`README.md`) estandarizados con **pnpm** y **Node.js 22**.
- Metadatos OpenGraph, `metadata.json` y `public/sitemap.xml` actualizados para GitHub Pages.
