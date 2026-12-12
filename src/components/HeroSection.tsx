import { AnimatePresence, motion } from 'motion/react';
import { ArrowDownRight, Monitor } from 'lucide-react';
import { useState } from 'react';
import {
  PREVIEW_SLIDES,
  type LocalizedContent,
  type PreviewSlide,
  type SiteLanguage,
  type ThemeMode
} from '../data/quicklinkContent';

interface HeroSectionProps {
  theme: ThemeMode;
  onThemeChange: (nextTheme: ThemeMode) => void;
  language: SiteLanguage;
  copy: LocalizedContent['hero'];
}

const BASE_URL = import.meta.env.BASE_URL;
const EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection({
  theme,
  onThemeChange,
  language,
  copy
}: HeroSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeSlide =
    PREVIEW_SLIDES.find((slide) => slide.theme === theme) ?? PREVIEW_SLIDES[0];
  const activeSrc = `${BASE_URL}${activeSlide.imagePath}`;
  const hasMainError = Boolean(failedImages[activeSlide.id]);

  const handleSelectSlide = (slide: PreviewSlide) => {
    onThemeChange(slide.theme);
  };

  return (
    <section id="inicio" className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] studio-grid-bg [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.14),transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium tracking-wide text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
            <span>{copy.metaParts[0]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-[var(--color-primary)] dark:text-[var(--color-accent-text-dark)]">
              {copy.metaParts[1]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{copy.metaParts[2]}</span>
          </div>

          <h1
            className="mt-5 font-display font-extrabold tracking-[-0.03em] text-[var(--color-text-light)] dark:text-[var(--color-text-dark)] leading-[1.04]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)', textWrap: 'balance' }}
          >
            {copy.headline}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark-light)]">
            {copy.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
            <motion.a
              href="#descargar"
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.14 }}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] dark:bg-[var(--color-primary-dark)] dark:hover:bg-[var(--color-primary-hover-dark)] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(37,99,235,0.45)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
            >
              <span>{copy.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>

            <a
              href="#que-hace"
              className="text-sm font-semibold text-[var(--color-text-light)] dark:text-[var(--color-text-dark)] hover:text-[var(--color-primary)] dark:hover:text-[var(--color-accent-text-dark)] underline decoration-[var(--color-border-light)] dark:decoration-[var(--color-border-surface-dark)] underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.secondaryLink}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
          className="mt-14"
        >
          <div className="overflow-hidden rounded-2xl border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-surface-light)] dark:bg-[var(--color-surface-dark)] shadow-[0_24px_64px_-16px_rgba(15,23,42,0.12)] dark:shadow-[0_24px_64px_-16px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-black/[0.03] dark:ring-white/[0.06]">
            <AnimatePresence mode="wait">
              {!hasMainError ? (
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: EASE }}
                  className="aspect-[1920/1048] w-full bg-[var(--color-surface-muted-light)] dark:bg-[var(--color-surface-muted-dark)]"
                >
                  <img
                    src={activeSrc}
                    alt={activeSlide.alt[language]}
                    width={1920}
                    height={1048}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [activeSlide.id]: true
                      }))
                    }
                    className="block h-full w-full object-contain"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={`fallback-${activeSlide.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="flex aspect-[1920/1048] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[var(--color-surface-light)] to-[var(--color-surface-muted-light)] dark:from-[var(--color-surface-dark)] dark:to-[var(--color-surface-muted-dark)] p-8 text-center"
                >
                  <Monitor className="h-9 w-9 text-[var(--color-primary)] dark:text-[var(--color-primary-dark)]" aria-hidden="true" />
                  <p className="font-display text-lg font-bold text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]">
                    QuickLink v1.3.0 ({activeSlide.label[language]})
                  </p>
                  <p className="max-w-md text-sm text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
                    {copy.fallbackSummary}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] px-5 py-3.5">
              <p className="text-xs leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark-light)]">
                <span className="font-semibold text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]">
                  {activeSlide.label[language]}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{activeSlide.caption[language]}</span>
              </p>
              <span className="font-mono text-[11px] tabular-nums text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
                QuickLink v1.3.0
              </span>
            </div>
          </div>

          <div
            role="group"
            aria-label={language === 'es' ? 'Selector de capturas Oscuro · ES y Claro · ES' : 'Screenshot selector Dark · ES and Light · ES'}
            className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {PREVIEW_SLIDES.map((slide) => {
              const isActive = slide.id === activeSlide.id;
              const thumbFailed = Boolean(failedImages[`thumb-${slide.id}`]);
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => handleSelectSlide(slide)}
                  aria-pressed={isActive}
                  className={`group overflow-hidden rounded-xl border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)] ${
                    isActive
                      ? 'border-[var(--color-primary)] dark:border-[var(--color-primary-dark)] bg-[var(--color-surface-light)] dark:bg-[var(--color-surface-dark)] shadow-sm'
                      : 'border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] bg-[var(--color-surface-light)]/60 dark:bg-[var(--color-surface-dark)]/60 hover:border-[var(--color-muted-light)] dark:hover:border-[var(--color-muted-dark)]'
                  }`}
                >
                  <div className="aspect-[1920/1048] w-full overflow-hidden bg-[var(--color-surface-muted-light)] dark:bg-[var(--color-surface-muted-dark)]">
                    {!thumbFailed ? (
                      <img
                        src={`${BASE_URL}${slide.imagePath}`}
                        alt={slide.alt[language]}
                        width={1920}
                        height={1048}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [`thumb-${slide.id}`]: true
                          }))
                        }
                        className="block h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <Monitor className="h-5 w-5 text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] px-4 py-2.5">
                    <span
                      className={`truncate text-xs font-semibold ${
                        isActive
                          ? 'text-[var(--color-primary)] dark:text-[var(--color-accent-text-dark)]'
                          : 'text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]'
                      }`}
                    >
                      {slide.label[language]}
                    </span>
                    <span className="truncate text-[11px] text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
                      {slide.theme === 'dark' ? 'Dark UI' : 'Light UI'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
