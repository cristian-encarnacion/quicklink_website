import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Download, Terminal } from 'lucide-react';
import type { LocalizedContent } from '../data/quicklinkContent';

interface InstallSectionProps {
  copy: LocalizedContent['installSection'];
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function InstallSection({ copy }: InstallSectionProps) {
  const [selectedId, setSelectedId] = useState<'fedora' | 'ubuntu' | 'appimage'>('fedora');
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const current =
    copy.options.find((item) => item.id === selectedId) ?? copy.options[0];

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
    const currentIndex = copy.options.findIndex((item) => item.id === current.id);
    let nextIndex = currentIndex;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % copy.options.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + copy.options.length) % copy.options.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = copy.options.length - 1;
    }

    const next = copy.options[nextIndex];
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
      className="border-t border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]"
              style={{ textWrap: 'balance' }}
            >
              {copy.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
              {copy.subtitle}
            </p>

            <div
              role="tablist"
              aria-label={copy.tabListLabel}
              onKeyDown={handleTabKeyDown}
              className="mt-8 inline-flex flex-wrap gap-1 rounded-lg border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-surface-muted-light)] dark:bg-[var(--color-surface-dark)] p-1"
            >
              {copy.options.map((option) => {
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
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[var(--color-primary)] text-white dark:bg-[var(--color-primary-dark)] shadow-sm'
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
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16, ease: EASE }}
                className="mt-6"
              >
                <p className="text-sm leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark-light)]">
                  {current.subtitle}
                </p>

                <div className="mt-6">
                  <motion.a
                    href={current.downloadHref}
                    download={current.fileName}
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.14 }}
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] dark:bg-[var(--color-primary-dark)] dark:hover:bg-[var(--color-primary-hover-dark)] px-5 py-3 text-xs font-semibold text-white shadow-[0_8px_24px_-6px_rgba(37,99,235,0.45)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.downloadPrefix} {current.fileName}</span>
                  </motion.a>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
                  {current.hint}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dedicated dark Linux terminal surface */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1117] text-slate-100 shadow-[0_20px_50px_-16px_rgba(15,23,42,0.28)]">
              <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-5 py-3.5">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
                  <span>{copy.terminalLabel} · {current.label}</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-live="polite"
                  aria-label={copied ? copy.copiedLabel : copy.copyLabel}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#3b82f6] transition-colors whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>{copy.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.copyLabel}</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto px-5 py-6 font-mono text-xs md:text-sm leading-relaxed text-slate-100">
                <code>{current.command}</code>
              </pre>
              <div className="border-t border-slate-800/90 px-5 py-3 text-xs text-slate-400">
                {copy.releaseNote}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
