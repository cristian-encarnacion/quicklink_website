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

export const FEATURES: FeatureHighlight[] = [
  {
    id: 'menu',
    index: '01',
    title: 'Directo a tu menú de aplicaciones',
    description:
      'Al importar un archivo .AppImage, QuickLink crea su acceso en el menú de Linux para que puedas abrirlo como cualquier programa instalado.',
    wide: true
  },
  {
    id: 'original',
    index: '02',
    title: 'Tu descarga sigue intacta',
    description:
      'Guarda una copia organizada en tu carpeta de aplicaciones sin mover ni borrar el archivo original.'
  },
  {
    id: 'personaliza',
    index: '03',
    title: 'Cambia nombre e ícono',
    description:
      'Renombra cualquier app, asigna una imagen propia o vuelve al ícono original cuando quieras.'
  },
  {
    id: 'actualiza',
    index: '04',
    title: 'Actualiza sin perder tus ajustes',
    description:
      'Cuando descargues una versión nueva, reemplaza la anterior conservando el nombre y el ícono que elegiste.',
    wide: true
  }
];

export const USAGE_STEPS: UsageStep[] = [
  {
    number: '01',
    title: 'Importa tu archivo',
    description:
      'Pulsa Importar y selecciona un .AppImage. QuickLink detecta su nombre, versión e ícono y lo añade automáticamente al menú.'
  },
  {
    number: '02',
    title: 'Edita o actualiza',
    description:
      'Usa Editar para ajustar el nombre o el ícono, o Actualizar para pasar a una nueva versión sin repetir tu configuración.'
  },
  {
    number: '03',
    title: 'Abre o limpia sin rastro',
    description:
      'Lanza tus apps con Abrir —incluso si falta FUSE 2 en tu sistema— o usa Eliminar para borrar copia y acceso tras confirmar.'
  }
];

const RELEASE_BASE =
  'https://github.com/cristian-encarnacion/quicklink_website/releases/download/v1.4.0';

export const DOWNLOAD_OPTIONS: DownloadOption[] = [
  {
    id: 'fedora',
    label: 'Fedora / RPM',
    subtitle: 'Para Fedora y distribuciones compatibles con paquetes RPM.',
    fileName: 'QuickLink-1.4.0-1.x86_64.rpm',
    downloadHref: `${RELEASE_BASE}/QuickLink-1.4.0-1.x86_64.rpm`,
    command: 'sudo dnf install ./QuickLink-1.4.0-1.x86_64.rpm',
    hint: 'Incluye todo lo necesario para abrir tus AppImage sin configuración adicional.'
  },
  {
    id: 'ubuntu',
    label: 'Ubuntu y Debian / DEB',
    subtitle: 'Para Ubuntu, Debian, Linux Mint y derivadas.',
    fileName: 'QuickLink_1.4.0_amd64.deb',
    downloadHref: `${RELEASE_BASE}/QuickLink_1.4.0_amd64.deb`,
    command: 'sudo apt install ./QuickLink_1.4.0_amd64.deb',
    hint: 'Si tu sistema no incluye FUSE 2, QuickLink ejecuta las aplicaciones de forma compatible automáticamente.'
  },
  {
    id: 'appimage',
    label: 'AppImage universal',
    subtitle: 'Para cualquier distribución Linux de 64 bits, sin instalar paquetes.',
    fileName: 'QuickLink_1.4.0_amd64.AppImage',
    downloadHref: `${RELEASE_BASE}/QuickLink_1.4.0_amd64.AppImage`,
    command: 'chmod +x QuickLink_1.4.0_amd64.AppImage\n./QuickLink_1.4.0_amd64.AppImage',
    hint: 'Solo dale permisos de ejecución y ábrelo directamente.'
  }
];
