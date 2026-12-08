export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] bg-[var(--color-bg-light)]/90 dark:bg-[var(--color-bg-dark)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        <a
          href="#inicio"
          className="font-display text-lg font-extrabold tracking-tight text-[var(--color-text-light)] dark:text-[var(--color-text-dark)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
        >
          QuickLink
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]"
        >
          <a
            href="#que-hace"
            className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
          >
            Qué hace
          </a>
          <a
            href="#como-funciona"
            className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
          >
            Cómo funciona
          </a>
          <a
            href="#descargar"
            className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
          >
            Descargar
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="#descargar"
            className="inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] dark:bg-[var(--color-primary-dark)] dark:hover:bg-[var(--color-primary-hover-dark)] px-4 py-2 text-xs font-semibold text-white dark:text-[var(--color-primary-text-dark)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
          >
            Descargar para Linux
          </a>
        </div>
      </div>
    </header>
  );
}
