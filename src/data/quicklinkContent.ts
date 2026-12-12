export type SiteLanguage = 'es' | 'en';
export type ThemeMode = 'dark' | 'light';

export interface PreviewSlide {
  id: 'dark-es' | 'light-es';
  imagePath: string;
  theme: ThemeMode;
  appLang: SiteLanguage;
  label: Record<SiteLanguage, string>;
  caption: Record<SiteLanguage, string>;
  alt: Record<SiteLanguage, string>;
}

export interface FeatureHighlight {
  id: string;
  index: string;
  title: string;
  description: string;
  wide?: boolean;
}

export interface UsageStep {
  number: string;
  title: string;
  description: string;
}

export interface DownloadOption {
  id: 'fedora' | 'ubuntu' | 'appimage';
  label: string;
  subtitle: string;
  fileName: string;
  downloadHref: string;
  command: string;
  hint: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface LocalizedContent {
  nav: {
    features: string;
    workflow: string;
    install: string;
    faq: string;
    cta: string;
  };
  hero: {
    metaParts: [string, string, string];
    headline: string;
    description: string;
    primaryCta: string;
    secondaryLink: string;
    previewHeading: string;
    siteLangLabel: string;
    fallbackSummary: string;
  };
  featuresSection: {
    title: string;
    subtitle: string;
    items: FeatureHighlight[];
  };
  workflowSection: {
    title: string;
    subtitle: string;
    steps: UsageStep[];
  };
  installSection: {
    title: string;
    subtitle: string;
    tabListLabel: string;
    terminalLabel: string;
    copyLabel: string;
    copiedLabel: string;
    downloadPrefix: string;
    releaseNote: string;
    options: DownloadOption[];
  };
  faqSection: {
    title: string;
    subtitle: string;
    items: FAQItem[];
  };
  footer: {
    tagline: string;
    repoLabel: string;
    releasesLabel: string;
    licenseNote: string;
  };
}

export const GITHUB_REPO_URL = 'https://github.com/cristian-encarnacion/quicklink_website';
export const RELEASE_TAG = 'v1.3.0';
const RELEASE_BASE = `${GITHUB_REPO_URL}/releases/download/${RELEASE_TAG}`;

export const PREVIEW_SLIDES: PreviewSlide[] = [
  {
    id: 'dark-es',
    imagePath: 'assets/aistudio/image_c772f284.png',
    theme: 'dark',
    appLang: 'es',
    label: {
      es: 'Oscuro · ES',
      en: 'Dark · ES'
    },
    caption: {
      es: 'Tabla de aplicaciones, panel lateral de categorías, filtro con Ctrl+K y acciones en tema oscuro.',
      en: 'Applications table, category sidebar, Ctrl+K filter bar, and quick actions in dark mode.'
    },
    alt: {
      es: 'Interfaz de QuickLink v1.3.0 en modo oscuro y español mostrando Obsidian, Zen Browser y Godot.',
      en: 'QuickLink v1.3.0 dark mode interface in Spanish showing Obsidian, Zen Browser, and Godot.'
    }
  },
  {
    id: 'light-es',
    imagePath: 'assets/aistudio/image_4f379f81.png',
    theme: 'light',
    appLang: 'es',
    label: {
      es: 'Claro · ES',
      en: 'Light · ES'
    },
    caption: {
      es: 'Tema claro de alto contraste con barra lateral de categorías y controles de ventana integrados.',
      en: 'High-contrast light theme with category sidebar and integrated window controls.'
    },
    alt: {
      es: 'Interfaz de QuickLink v1.3.0 en modo claro y español con lista de aplicaciones y categorías.',
      en: 'QuickLink v1.3.0 light mode interface in Spanish with application list and categories.'
    }
  }
];

export const SITE_CONTENT: Record<SiteLanguage, LocalizedContent> = {
  es: {
    nav: {
      features: 'Novedades',
      workflow: 'Cómo funciona',
      install: 'Instalación',
      faq: 'FAQ',
      cta: 'Descargar'
    },
    hero: {
      metaParts: ['Linux 64-bit', 'Versión 1.3.0', 'Licencia MIT'],
      headline: 'Tu centro de control para AppImage en Linux.',
      description:
        'QuickLink 1.3.0 estrena interfaz con categorías, búsqueda instantánea con Ctrl+K, cambio directo entre español e inglés y tema claro u oscuro. Importa tus .AppImage sin mover el original y ábrelos desde el menú de aplicaciones.',
      primaryCta: 'Descargar para Linux',
      secondaryLink: 'Explorar novedades v1.3.0',
      previewHeading: 'Interfaz real de QuickLink v1.3.0',
      siteLangLabel: 'Idioma de la web',
      fallbackSummary:
        'Organiza tus aplicaciones por categorías, filtra con Ctrl+K, edita íconos y ejecuta sin FUSE 2 desde una sola ventana.'
    },
    featuresSection: {
      title: 'Qué cambia en QuickLink 1.3.0',
      subtitle:
        'Una interfaz reconstruida para gestionar decenas de AppImage con orden, rapidez y cero fricción en tu escritorio Linux.',
      items: [
        {
          id: 'categorias-tabla',
          index: '01.',
          title: 'Categorías y tabla unificada',
          description:
            'Agrupa tus programas en categorías personalizadas desde la barra lateral y consulta versión, categoría asignada y acciones (Actualizar, Editar, Eliminar y Abrir) en una vista limpia.',
          wide: true
        },
        {
          id: 'filtro-ctrl-k',
          index: '02.',
          title: 'Filtro instantáneo con Ctrl+K',
          description:
            'Salta a la barra de búsqueda con Ctrl+K y filtra tu biblioteca de aplicaciones al instante sin apartar las manos del teclado.'
        },
        {
          id: 'bilingue-tema',
          index: '03.',
          title: 'Bilingüe (ES / EN) y tema dual',
          description:
            'Cambia entre español e inglés o alterna entre tema claro y oscuro directamente desde la barra superior de la aplicación.'
        },
        {
          id: 'copia-segura',
          index: '04.',
          title: 'Tu descarga original permanece intacta',
          description:
            'Al importar un .AppImage, QuickLink guarda una copia organizada, detecta nombre, versión e ícono y crea el acceso directo en tu menú de Linux sin tocar el archivo original.',
          wide: true
        },
        {
          id: 'sin-fuse-2',
          index: '05.',
          title: 'Ejecución compatible incluso sin FUSE 2',
          description:
            'En distribuciones modernas donde libfuse2 ya no viene instalada por defecto, QuickLink lanza tus aplicaciones de forma compatible automáticamente.',
          wide: true
        },
        {
          id: 'actualiza-limpia',
          index: '06.',
          title: 'Actualiza o elimina sin dejar rastro',
          description:
            'Sustituye versiones antiguas conservando tu nombre e ícono personalizado, o borra copia y lanzador del sistema tras confirmar.'
        }
      ]
    },
    workflowSection: {
      title: 'Flujo de trabajo directo en tres pasos',
      subtitle:
        'Importa una sola vez, organiza por categorías y olvídate de gestionar lanzadores manualmente.',
      steps: [
        {
          number: '01.',
          title: 'Importa tu .AppImage',
          description:
            'Pulsa el botón de importación en la barra lateral y selecciona tu archivo. QuickLink extrae nombre, versión e ícono y lo añade al menú de Linux.'
        },
        {
          number: '02.',
          title: 'Categoriza y personaliza',
          description:
            'Crea categorías propias, cambia el nombre o el ícono con Editar, o sustituye la versión anterior con Actualizar manteniendo tus ajustes.'
        },
        {
          number: '03.',
          title: 'Filtra y abre al instante',
          description:
            'Usa Ctrl+K para encontrar cualquier app y lánzala con Abrir —con o sin FUSE 2— o elimínala limpiamente cuando ya no la necesites.'
        }
      ]
    },
    installSection: {
      title: 'Instala QuickLink v1.3.0 en tu distribución',
      subtitle:
        'Disponible como paquete nativo RPM para Fedora, DEB para Ubuntu/Debian o en formato AppImage universal de 64 bits.',
      tabListLabel: 'Formatos de descarga para Linux',
      terminalLabel: 'Comando de instalación',
      copyLabel: 'Copiar',
      copiedLabel: 'Copiado',
      downloadPrefix: 'Descargar',
      releaseNote: 'Paquetes oficiales alojados en GitHub Releases (v1.3.0).',
      options: [
        {
          id: 'fedora',
          label: 'Fedora / RPM',
          subtitle: 'Para Fedora, Nobara y distribuciones compatibles con paquetes RPM.',
          fileName: 'QuickLink-1.3.0-1.x86_64.rpm',
          downloadHref: `${RELEASE_BASE}/QuickLink-1.3.0-1.x86_64.rpm`,
          command: 'sudo dnf install ./QuickLink-1.3.0-1.x86_64.rpm',
          hint: 'Incluye todo lo necesario para importar y abrir archivos .AppImage sin configuración manual.'
        },
        {
          id: 'ubuntu',
          label: 'Ubuntu y Debian / DEB',
          subtitle: 'Para Ubuntu, Debian, Linux Mint, Pop!_OS y derivadas.',
          fileName: 'QuickLink_1.3.0_amd64.deb',
          downloadHref: `${RELEASE_BASE}/QuickLink_1.3.0_amd64.deb`,
          command: 'sudo apt install ./QuickLink_1.3.0_amd64.deb',
          hint: 'Funciona incluso en versiones recientes de Ubuntu sin FUSE 2 preinstalado.'
        },
        {
          id: 'appimage',
          label: 'AppImage universal',
          subtitle: 'Para cualquier distribución Linux x86_64, sin instalar paquetes.',
          fileName: 'QuickLink_1.3.0_amd64.AppImage',
          downloadHref: `${RELEASE_BASE}/QuickLink_1.3.0_amd64.AppImage`,
          command: 'chmod +x QuickLink_1.3.0_amd64.AppImage\n./QuickLink_1.3.0_amd64.AppImage',
          hint: 'Otorga permisos de ejecución y ábrelo directamente.'
        }
      ]
    },
    faqSection: {
      title: 'Preguntas frecuentes',
      subtitle: 'Detalles clave sobre QuickLink v1.3.0, compatibilidad y desinstalación.',
      items: [
        {
          id: 'novedades-130',
          question: '¿Qué novedades trae la versión 1.3.0?',
          answer:
            'La v1.3.0 rediseña por completo la ventana principal con una tabla de aplicaciones más clara, barra lateral para crear y filtrar categorías, búsqueda rápida con Ctrl+K, selector de idioma ES/EN en tiempo real y tema claro/oscuro renovado.'
        },
        {
          id: 'fuse-2',
          question: '¿Qué es FUSE 2 y por qué QuickLink funciona sin él?',
          answer:
            'Muchas distribuciones modernas como Ubuntu 24.04 ya no traen libfuse2 instalada por defecto, lo que impide ejecutar ciertos .AppImage directamente. QuickLink detecta esa situación y lanza las aplicaciones de forma compatible automáticamente.'
        },
        {
          id: 'rpm-deb-appimage',
          question: '¿Qué formato debería descargar: RPM, DEB o AppImage?',
          answer:
            'Usa RPM en Fedora y derivadas (dnf), DEB en Ubuntu, Debian o Linux Mint (apt), y AppImage si prefieres un ejecutable portable válido en cualquier distribución Linux de 64 bits.'
        },
        {
          id: 'desinstalacion',
          question: '¿Cómo desinstalo QuickLink o elimino una aplicación importada?',
          answer:
            'Para quitar una app importada, pulsa Eliminar dentro de QuickLink: borrará la copia organizada y el acceso del menú tras confirmar. Para desinstalar QuickLink usa `sudo dnf remove quicklink` (RPM), `sudo apt remove quicklink` (DEB) o borra el archivo si usas el AppImage.'
        },
        {
          id: 'privacidad-archivos',
          question: '¿QuickLink modifica mi archivo .AppImage original?',
          answer:
            'No. Al importar, QuickLink guarda una copia organizada en su carpeta de aplicaciones y deja tu descarga original intacta.'
        }
      ]
    },
    footer: {
      tagline: 'Gestor de aplicaciones AppImage para Linux · Código abierto MIT',
      repoLabel: 'Repositorio en GitHub',
      releasesLabel: 'Lanzamientos (v1.3.0)',
      licenseNote: 'Proyecto público en GitHub Pages.'
    }
  },
  en: {
    nav: {
      features: "What's New",
      workflow: 'How It Works',
      install: 'Install',
      faq: 'FAQ',
      cta: 'Download'
    },
    hero: {
      metaParts: ['Linux 64-bit', 'Version 1.3.0', 'MIT License'],
      headline: 'Your control center for AppImage on Linux.',
      description:
        'QuickLink 1.3.0 introduces a redesigned interface with custom categories, instant Ctrl+K filtering, live ES/EN language switching, and light/dark themes. Import .AppImage files without touching the original and launch them from your system menu.',
      primaryCta: 'Download for Linux',
      secondaryLink: 'Explore v1.3.0 updates',
      previewHeading: 'Actual QuickLink v1.3.0 interface',
      siteLangLabel: 'Site language',
      fallbackSummary:
        'Organize apps by category, filter with Ctrl+K, edit icons, and run without FUSE 2 from one window.'
    },
    featuresSection: {
      title: "What's new in QuickLink 1.3.0",
      subtitle:
        'A rebuilt desktop UI designed to keep your AppImage collection organized, searchable, and ready to launch.',
      items: [
        {
          id: 'categorias-tabla',
          index: '01.',
          title: 'Categories and unified app table',
          description:
            'Group your programs into custom categories from the sidebar and view app version, category, and actions (Update, Edit, Delete, Open) in a single structured table.',
          wide: true
        },
        {
          id: 'filtro-ctrl-k',
          index: '02.',
          title: 'Instant Ctrl+K filtering',
          description:
            'Jump straight to the filter bar with Ctrl+K and narrow down your applications immediately from the keyboard.'
        },
        {
          id: 'bilingue-tema',
          index: '03.',
          title: 'Bilingual (ES / EN) & dual theme',
          description:
            'Switch between Spanish and English or toggle light and dark mode directly from the top bar.'
        },
        {
          id: 'copia-segura',
          index: '04.',
          title: 'Original downloads stay untouched',
          description:
            'When importing an .AppImage, QuickLink stores an organized copy, extracts name, version, and icon, and registers the Linux desktop shortcut without moving your original file.',
          wide: true
        },
        {
          id: 'sin-fuse-2',
          index: '05.',
          title: 'Compatible execution even without FUSE 2',
          description:
            'On modern Linux distributions that ship without libfuse2 by default, QuickLink runs your AppImage files automatically in compatible mode.',
          wide: true
        },
        {
          id: 'actualiza-limpia',
          index: '06.',
          title: 'Update or remove cleanly',
          description:
            'Replace older builds while preserving your custom name and icon, or remove both the stored copy and menu entry after confirmation.'
        }
      ]
    },
    workflowSection: {
      title: 'Three-step desktop workflow',
      subtitle:
        'Import once, organize into categories, and stop managing .desktop shortcuts by hand.',
      steps: [
        {
          number: '01.',
          title: 'Import your .AppImage',
          description:
            'Click the import button in the sidebar and choose a file. QuickLink detects name, version, and icon and adds it to your Linux menu.'
        },
        {
          number: '02.',
          title: 'Categorize and customize',
          description:
            'Create categories, rename or swap icons with Edit, or upgrade to a newer version with Update while keeping your setup.'
        },
        {
          number: '03.',
          title: 'Filter and launch immediately',
          description:
            'Press Ctrl+K to locate any app and click Open — with or without FUSE 2 — or delete it cleanly when you no longer need it.'
        }
      ]
    },
    installSection: {
      title: 'Install QuickLink v1.3.0 on Linux',
      subtitle:
        'Available as native RPM for Fedora, DEB for Ubuntu/Debian, or a universal 64-bit AppImage.',
      tabListLabel: 'Linux download formats',
      terminalLabel: 'Install command',
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
      downloadPrefix: 'Download',
      releaseNote: 'Official packages hosted on GitHub Releases (v1.3.0).',
      options: [
        {
          id: 'fedora',
          label: 'Fedora / RPM',
          subtitle: 'For Fedora, Nobara, and RPM-based distributions.',
          fileName: 'QuickLink-1.3.0-1.x86_64.rpm',
          downloadHref: `${RELEASE_BASE}/QuickLink-1.3.0-1.x86_64.rpm`,
          command: 'sudo dnf install ./QuickLink-1.3.0-1.x86_64.rpm',
          hint: 'Includes everything needed to import and run .AppImage files out of the box.'
        },
        {
          id: 'ubuntu',
          label: 'Ubuntu & Debian / DEB',
          subtitle: 'For Ubuntu, Debian, Linux Mint, Pop!_OS, and derivatives.',
          fileName: 'QuickLink_1.3.0_amd64.deb',
          downloadHref: `${RELEASE_BASE}/QuickLink_1.3.0_amd64.deb`,
          command: 'sudo apt install ./QuickLink_1.3.0_amd64.deb',
          hint: 'Works seamlessly even on recent Ubuntu releases without FUSE 2 preinstalled.'
        },
        {
          id: 'appimage',
          label: 'Universal AppImage',
          subtitle: 'For any 64-bit Linux distribution without installing system packages.',
          fileName: 'QuickLink_1.3.0_amd64.AppImage',
          downloadHref: `${RELEASE_BASE}/QuickLink_1.3.0_amd64.AppImage`,
          command: 'chmod +x QuickLink_1.3.0_amd64.AppImage\n./QuickLink_1.3.0_amd64.AppImage',
          hint: 'Grant execution permission and launch directly.'
        }
      ]
    },
    faqSection: {
      title: 'Frequently asked questions',
      subtitle: 'Key details about QuickLink v1.3.0, compatibility, and cleanup.',
      items: [
        {
          id: 'novedades-130',
          question: "What's new in version 1.3.0?",
          answer:
            'Version 1.3.0 introduces a completely redesigned main window with an applications table, a category management sidebar, instant Ctrl+K filtering, live ES/EN language switching, and refreshed light/dark themes.'
        },
        {
          id: 'fuse-2',
          question: 'What is FUSE 2 and how does QuickLink handle it?',
          answer:
            'Modern distributions like Ubuntu 24.04 no longer ship libfuse2 by default, preventing many .AppImage files from launching directly. QuickLink detects this and launches apps automatically in compatible mode.'
        },
        {
          id: 'rpm-deb-appimage',
          question: 'Which package should I download: RPM, DEB, or AppImage?',
          answer:
            'Choose RPM for Fedora and derivatives (dnf), DEB for Ubuntu, Debian, or Linux Mint (apt), or AppImage for a portable binary across any 64-bit Linux distribution.'
        },
        {
          id: 'desinstalacion',
          question: 'How do I uninstall QuickLink or remove an imported app?',
          answer:
            'To remove an imported app, click Delete inside QuickLink to remove both its stored copy and desktop shortcut. To uninstall QuickLink itself, run `sudo dnf remove quicklink` (RPM), `sudo apt remove quicklink` (DEB), or delete the AppImage file.'
        },
        {
          id: 'privacidad-archivos',
          question: 'Does QuickLink modify my original .AppImage file?',
          answer:
            'No. QuickLink stores an organized copy in its application directory and leaves your original downloaded file untouched.'
        }
      ]
    },
    footer: {
      tagline: 'Linux AppImage desktop manager · Open source MIT',
      repoLabel: 'GitHub Repository',
      releasesLabel: 'Releases (v1.3.0)',
      licenseNote: 'Public project hosted on GitHub Pages.'
    }
  }
};
