import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Monitor, Moon, Sun, ArrowDownRight } from 'lucide-react';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onThemeChange: (nextTheme: 'dark' | 'light') => void;
}

const BASE_URL = import.meta.env.BASE_URL;

const PREVIEW_ASSETS = {
  dark: {
    webp: `${BASE_URL}captures/dark.webp`,
    png: `${BASE_URL}captures/dark.png`,
    alt: 'Ventana principal de QuickLink en tema oscuro con Zen Browser y Obsidian.'
  },
  light: {
    webp: `${BASE_URL}captures/light.webp`,
    png: `${BASE_URL}captures/ligth.png`,
    alt: 'Ventana principal de QuickLink en tema claro con lista de aplicaciones.'
  }
} as const;

const EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ theme, onThemeChange }: HeroSectionProps) {
  const [imageError, setImageError] = useState<Record<'dark' | 'light', boolean>>({
    dark: false,
    light: false
  });

  const activeAsset = PREVIEW_ASSETS[theme];
  const hasError = imageError[theme];

  return (
    <section id="inicio" className="pt-14 pb-20 md:pt-20 md:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="max-w-3xl"
        >
          <p className="text-xs font-medium text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
            Aplicación de escritorio para Linux
          </p>

          <h1
            className="mt-4 font-display font-extrabold tracking-tight text-[var(--color-text-light)] dark:text-[var(--color-text-dark)] leading-[1.06]"
            style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)', textWrap: 'balance' }}
          >
            Tus AppImage organizados, en tu menú y listos para abrir.
          </h1>

          <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark-light)]">
            Importa tus archivos <span className="font-medium text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]">.AppImage</span> sin mover el original, crea accesos directos en el menú de aplicaciones, cambia su nombre o ícono y actualiza versiones en segundos.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <motion.a
              href="#descargar"
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.14 }}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] dark:bg-[var(--color-primary-dark)] dark:hover:bg-[var(--color-primary-hover-dark)] px-6 py-3 text-sm font-semibold text-white dark:text-[var(--color-primary-text-dark)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
            >
              Descargar para Linux
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>

            <a
              href="#como-funciona"
              className="text-sm font-semibold text-[var(--color-text-light)] dark:text-[var(--color-text-dark)] hover:text-[var(--color-primary)] dark:hover:text-[var(--color-accent-dark)] underline decoration-[var(--color-border-light)] dark:decoration-[var(--color-decoration-dark)] underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ver cómo funciona
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
          className="mt-14"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
            <p className="text-xs font-medium text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
              Interfaz en modo claro y oscuro
            </p>

            <div
              role="group"
              aria-label="Cambiar apariencia"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-surface-light)] dark:bg-[var(--color-surface-dark)] p-1"
            >
              <button
                type="button"
                onClick={() => onThemeChange('dark')}
                aria-pressed={theme === 'dark'}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  theme === 'dark'
                    ? 'bg-[var(--color-primary-dark)] text-[var(--color-primary-text-dark)]'
                    : 'text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)] hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)]'
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                Oscuro
              </button>
              <button
                type="button"
                onClick={() => onThemeChange('light')}
                aria-pressed={theme === 'light'}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  theme === 'light'
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)] hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)]'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                Claro
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-surface-light)] dark:bg-[var(--color-surface-dark)] p-2 md:p-3">
            <AnimatePresence mode="wait">
              {!hasError ? (
                <motion.div
                  key={theme}
                  initial={{ opacity: 0, scale: 0.992 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.992 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  onError={() =>
                    setImageError((prev) => ({
                      ...prev,
                      [theme]: true
                    }))
                  }
                  className="block w-full rounded-xl object-cover overflow-hidden"
                >
                  <picture>
                    <source
                      type="image/webp"
                      srcSet={activeAsset.webp}
                      width={780}
                      height={517}
                    />
                    <img
                      src={activeAsset.png}
                      alt={activeAsset.alt}
                      width={780}
                      height={517}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="block w-full h-auto rounded-xl object-cover"
                    />
                  </picture>
                </motion.div>
              ) : (
                <motion.div
                  key={`fallback-${theme}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex min-h-[340px] flex-col items-center justify-center gap-3 rounded-xl bg-gradient-to-br from-[var(--color-surface-light)] to-[var(--color-gradient-light-end)] dark:from-[var(--color-surface-dark)] dark:to-[var(--color-gradient-dark-end)] p-8 text-center"
                >
                  <Monitor className="h-9 w-9 text-[var(--color-primary)] dark:text-[var(--color-primary-dark)]" aria-hidden="true" />
                  <p className="font-display text-lg font-bold text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]">
                    QuickLink ({theme === 'dark' ? 'Oscuro' : 'Claro'})
                  </p>
                  <p className="max-w-md text-sm text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
                    Importa, actualiza, edita, elimina o abre tus aplicaciones desde una sola ventana.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
