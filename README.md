# QuickLink — Sitio web

Sitio público de presentación y descarga de **QuickLink**, una aplicación de escritorio para Linux que importa, organiza y ejecuta archivos `.AppImage` sin modificar el original.

El sitio está construido con React, Vite y Tailwind CSS, y se publica en GitHub Pages.

## Requisitos

- Node.js `^20.19.0` o `>=22.12.0`
- pnpm `12.23.0`

## Desarrollo

```bash
pnpm install
pnpm dev
```

El sitio queda disponible en `http://localhost:3000`.

## Comprobaciones

```bash
pnpm lint
pnpm build
```

## Compilar para GitHub Pages

GitHub Pages sirve el sitio bajo `/<nombre-del-repo>/`, así que el build necesita un `base` distinto de `/`:

```bash
VITE_BASE_PATH=/quicklink_website pnpm build
```

El resultado se genera en `dist/`.

## Despliegue

El repositorio incluye `.github/workflows/deploy.yml`, que compila y publica `dist` en GitHub Pages en cada push a `main` o `master`, y también de forma manual.

Para activarlo:

1. Entra en **Settings → Pages**.
2. En **Build and deployment**, selecciona **Source: GitHub Actions**.
3. Haz push a `main` o `master`.

El workflow obtiene el `base_path` real de Pages, por lo que funciona tanto en `https://usuario.github.io/repo/` como en un dominio propio.

## Descargas

Los paquetes se publican en el repositorio de releases `cristian-encarnacion/quicklink_website`, etiqueta `v1.4.0`:

- `QuickLink-1.4.0-1.x86_64.rpm`
- `QuickLink_1.4.0_amd64.deb`
- `QuickLink_1.4.0_amd64.AppImage`

Los enlaces del sitio apuntan a:

```text
https://github.com/cristian-encarnacion/quicklink_website/releases/download/v1.4.0
```

## Estructura

```text
src/
  components/     Secciones y piezas de la interfaz
  data/           Contenido y enlaces de descarga
  index.css       Tokens y estilos globales
public/           Imágenes, iconos y archivos estáticos
.github/          Workflows de CI y despliegue
```

## Licencia

MIT. Consulta [LICENSE](LICENSE).
