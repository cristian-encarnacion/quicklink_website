export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-base font-extrabold text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]">
            QuickLink
          </p>
          <p className="mt-1 text-xs text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
            Gestor de aplicaciones AppImage para Linux
          </p>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]"
        >
          <a href="#que-hace" className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]">
            Qué hace
          </a>
          <a href="#como-funciona" className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]">
            Cómo funciona
          </a>
          <a href="#descargar" className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]">
            Descargar
          </a>
        </nav>
      </div>
    </footer>
  );
}
