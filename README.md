# QuickLink — Sitio web oficial (v1.3.0)

Sitio web público de presentación y descarga de **QuickLink v1.3.0**, la aplicación de escritorio para Linux que permite importar, organizar por categorías, buscar con `Ctrl+K`, personalizar, actualizar y ejecutar archivos `.AppImage` sin modificar el archivo original.

Está construido como una aplicación estática con **React 19**, **Vite 8**, **Tailwind CSS v4** y **Motion**, preparada para desplegarse directamente en **GitHub Pages**.

---

## Características del sitio

- **Diseño bilingüe (ES / EN)**: Cambio inmediato de idioma y persistencia en `localStorage` desde la barra superior (`Header`).
- **Tema Oscuro / Claro**: Paleta *Obsidian / Alabaster* con acento azul cobalto alineada con la interfaz de escritorio de QuickLink v1.3.0, también conmutables desde el header.
- **Capturas reales de QuickLink v1.3.0**: Galería sincronizada con los modos **Oscuro · ES** y **Claro · ES** respetando su relación de aspecto original (`1920×1048`) sin recortes.
- **Sección de instalación por distribución**: Pestañas accesibles por teclado para **Fedora / RPM**, **Ubuntu y Debian / DEB** y **AppImage universal** con copia de comandos en un clic.
- **100 % estático y apto para repositorio público**: No requiere backend, base de datos ni variables secretas.

---

## Requisitos previos

- **Node.js** `^20.19.0` o `>=22.12.0`
- **pnpm** `12.26.0` (versión fijada en los workflows de CI)

---

## Desarrollo local

Instala las dependencias y levanta el servidor de desarrollo:

```bash
pnpm install
pnpm dev
```

La aplicación estará disponible en `http://localhost:3000`.

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Inicia el servidor local de Vite en el puerto `3000` (`0.0.0.0`). |
| `pnpm lint` | Verifica los tipos de TypeScript (`tsc --noEmit`). |
| `pnpm build` | Compila los archivos estáticos de producción en `dist/`. |
| `pnpm preview` | Previsualiza localmente el build generado en `dist/`. |
| `pnpm clean` | Elimina la carpeta de compilación `dist/`. |

---

## Compilación y despliegue en GitHub Pages

### Compilación manual con `base` de subdirectorio

Cuando GitHub Pages publica el sitio bajo `https://<usuario>.github.io/<repo>/`, Vite necesita conocer la ruta base mediante `VITE_BASE_PATH`:

```bash
VITE_BASE_PATH=/quicklink_website pnpm build
```

Los archivos finales quedan en `dist/` (incluyendo `public/.nojekyll`, `robots.txt`, `sitemap.xml` y las capturas en `assets/aistudio/`).

### Despliegue automático con GitHub Actions

El proyecto incluye dos workflows en `.github/workflows/`:

- **`deploy.yml`**: Se ejecuta automáticamente en cada `push` a `main` o `master` (y manualmente con `workflow_dispatch`). Instala dependencias con `pnpm`, obtiene `base_path` mediante `actions/configure-pages@v5`, compila `dist/` y lo publica en GitHub Pages.
- **`ci.yml`**: Se ejecuta en cada `pull_request` verificando `pnpm lint` y `pnpm build`.

Para habilitar GitHub Pages por primera vez:

1. Ve a **Settings → Pages** en tu repositorio de GitHub.
2. En **Build and deployment → Source**, selecciona **GitHub Actions**.
3. Haz `push` a la rama `main` o `master`.

> **Seguridad en repositorio público:** Este sitio no usa claves privadas ni tokens en el código fuente. Si añades configuración local en `.env`, permanece ignorada por `.gitignore` (solo `.env.example` es público).

---

## Descargas referenciadas (v1.3.0)

Los enlaces y comandos de la sección de instalación apuntan a los lanzamientos públicos en GitHub Releases (`cristian-encarnacion/quicklink_website`, etiqueta `v1.3.0`):

- **Fedora / RPM**: `QuickLink-1.3.0-1.x86_64.rpm`
- **Ubuntu y Debian / DEB**: `QuickLink_1.3.0_amd64.deb`
- **AppImage universal (x86_64)**: `QuickLink_1.3.0_amd64.AppImage`

URL base de releases:

```text
https://github.com/cristian-encarnacion/quicklink_website/releases/download/v1.3.0
```

---

## Personalización y mantenimiento

- **Textos, novedades y enlaces de descarga**: Edita [`src/data/quicklinkContent.ts`](src/data/quicklinkContent.ts).
- **Tokens de color y tipografía**: Edita [`src/index.css`](src/index.css) y las fuentes en [`index.html`](index.html).
- **Capturas de pantalla**: Coloca las imágenes en `public/assets/aistudio/` y referencia la ruta relativa en `PREVIEW_SLIDES` dentro de `src/data/quicklinkContent.ts` (se resuelven automáticamente con `import.meta.env.BASE_URL`).

---

## Estructura del proyecto

```text
├── .github/
│   └── workflows/
│       ├── ci.yml                  # Integración continua (pnpm lint + build)
│       └── deploy.yml              # Despliegue automático a GitHub Pages
├── public/
│   ├── assets/aistudio/            # Capturas reales de QuickLink v1.3.0
│   ├── .nojekyll                   # Evita procesamiento Jekyll en GitHub Pages
│   ├── _headers                    # Cabeceras de caché para assets estáticos
│   ├── icon.png                    # Ícono / favicon del sitio
│   ├── robots.txt                  # Directivas para buscadores
│   └── sitemap.xml                 # Mapa del sitio para SEO
├── src/
│   ├── components/
│   │   ├── Header.tsx              # Navegación superior, idioma ES/EN y tema
│   │   ├── HeroSection.tsx         # Encabezado principal y galería v1.3.0
│   │   ├── WorkflowSection.tsx     # Novedades (6 tarjetas) y flujo en 3 pasos
│   │   ├── InstallSection.tsx      # Descargas RPM/DEB/AppImage y terminal
│   │   ├── FAQSection.tsx          # Preguntas frecuentes
│   │   └── Footer.tsx              # Pie de página y enlaces al repositorio
│   ├── data/
│   │   └── quicklinkContent.ts     # Contenido bilingüe ES/EN y configuración
│   ├── App.tsx                     # Estado global de idioma y tema
│   ├── index.css                   # Sistema de diseño Tailwind CSS v4
│   └── main.tsx                    # Punto de entrada React
├── .env.example                    # Plantilla de variables públicas opcionales
├── index.html                      # Documento raíz y metadatos OpenGraph
├── package.json                    # Dependencias, versión y scripts del proyecto
├── pnpm-lock.yaml                  # Lockfile reproducible de pnpm
├── pnpm-workspace.yaml             # Configuración de builds para pnpm
├── tsconfig.json                   # Configuración de TypeScript
└── vite.config.ts                  # Configuración de Vite y ruta base
```

---

## Licencia

Distribuido bajo licencia **MIT**. Consulta [LICENSE](LICENSE) para más detalles.
