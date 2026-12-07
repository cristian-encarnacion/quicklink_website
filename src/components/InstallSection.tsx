import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DOWNLOAD_OPTIONS } from '../data/quicklinkContent';
import { Check, Copy, Download, Terminal } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;

export function InstallSection() {
  const [selectedId, setSelectedId] = useState<'fedora' | 'ubuntu' | 'appimage'>('fedora');
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const current =
    DOWNLOAD_OPTIONS.find((item) => item.id === selectedId) ?? DOWNLOAD_OPTIONS[0];

  const selectTab = (id: 'fedora' | 'ubuntu' | 'appimage') => {
    setSelectedId(id);
    setCopied(false);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const navigationKeys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (!navigationKeys.includes(event.key)) {
      return;
    }

    event.preventDefault();
    const currentIndex = DOWNLOAD_OPTIONS.findIndex((item) => item.id === current.id);
    let nextIndex = currentIndex;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % DOWNLOAD_OPTIONS.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + DOWNLOAD_OPTIONS.length) % DOWNLOAD_OPTIONS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = DOWNLOAD_OPTIONS.length - 1;
    }

    const next = DOWNLOAD_OPTIONS[nextIndex];
    selectTab(next.id);
    tabRefs.current[next.id]?.focus();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="descargar"
      className="border-t border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="max-w-2xl"
        >
          <h2
            className="font-display text-2xl md:text-4xl font-bold tracking-tight text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]"
            style={{ textWrap: 'balance' }}
          >
            Instálalo en tu distribución Linux
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
            Disponible en paquete RPM para Fedora, paquete DEB para Ubuntu/Debian o en formato AppImage universal para sistemas de 64 bits.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mt-10 rounded-2xl border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-surface-light)]/70 dark:bg-[var(--color-surface-dark)] p-6 md:p-8"
        >
          <div
            role="tablist"
            aria-label="Opciones de descarga para Linux"
            onKeyDown={handleTabKeyDown}
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-bg-light)] dark:bg-[var(--color-bg-dark)] p-1.5"
          >
            {DOWNLOAD_OPTIONS.map((option) => {
              const active = option.id === current.id;
              return (
                <button
                  key={option.id}
                  ref={(node) => {
                    tabRefs.current[option.id] = node;
                  }}
                  id={`tab-${option.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`panel-${option.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => selectTab(option.id)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[var(--color-primary)] text-white dark:bg-[var(--color-primary-dark)] dark:text-[var(--color-primary-text-dark)]'
                      : 'text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)] hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              id={`panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${current.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: EASE }}
              className="mt-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]">
                    {current.label}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark-light)]">
                    {current.subtitle}
                  </p>
                </div>

                <motion.a
                  href={current.downloadHref}
                  download={current.fileName}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.14 }}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] dark:bg-[var(--color-primary-dark)] dark:hover:bg-[var(--color-primary-hover-dark)] px-5 py-2.5 text-xs font-semibold text-white dark:text-[var(--color-primary-text-dark)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Descargar {current.fileName}</span>
                </motion.a>
              </div>

              <div className="mt-5 rounded-xl border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-bg-light)] dark:bg-[var(--color-bg-dark)] p-4">
                <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-[var(--color-border-light)] dark:border-[var(--color-border-dark)]">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
                    <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                    Terminal
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-live="polite"
                    aria-label={copied ? 'Comando copiado' : 'Copiar comando de instalación'}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-light)] dark:text-[#e2e0ee] hover:border-[var(--color-primary)] dark:hover:border-[var(--color-primary-dark)] transition-colors whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-3 overflow-x-auto font-mono text-xs md:text-sm leading-relaxed text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]">
                  <code>{current.command}</code>
                </pre>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
                {current.hint}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
