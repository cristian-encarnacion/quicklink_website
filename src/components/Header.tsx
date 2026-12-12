import { Languages, Moon, Sun } from 'lucide-react';
import type {
  LocalizedContent,
  SiteLanguage,
  ThemeMode
} from '../data/quicklinkContent';

interface HeaderProps {
  nav: LocalizedContent['nav'];
  theme: ThemeMode;
  onThemeChange: (nextTheme: ThemeMode) => void;
  language: SiteLanguage;
  onLanguageChange: (nextLang: SiteLanguage) => void;
}

export function Header({
  nav,
  theme,
  onThemeChange,
  language,
  onLanguageChange
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] bg-[var(--color-bg-light)]/85 dark:bg-[var(--color-bg-dark)]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        <a
          href="#inicio"
          className="font-display text-lg font-extrabold tracking-tight text-[var(--color-text-light)] dark:text-[var(--color-text-dark)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
        >
          QuickLink
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]"
        >
          <a
            href="#que-hace"
            className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
          >
            {nav.features}
          </a>
          <a
            href="#como-funciona"
            className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
          >
            {nav.workflow}
          </a>
          <a
            href="#descargar"
            className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
          >
            {nav.install}
          </a>
          <a
            href="#faq"
            className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
          >
            {nav.faq}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={language === 'es' ? 'Idioma de la web' : 'Site language'}
            className="inline-flex items-center gap-0.5 rounded-lg border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-surface-light)] dark:bg-[var(--color-surface-dark)] p-0.5"
          >
            <span
              className="hidden sm:inline-flex px-1.5 text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]"
              aria-hidden="true"
            >
              <Languages className="h-3.5 w-3.5" />
            </span>
            <button
              type="button"
              onClick={() => onLanguageChange('es')}
              aria-pressed={language === 'es'}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                language === 'es'
                  ? 'bg-[var(--color-primary)] text-white dark:bg-[var(--color-primary-dark)]'
                  : 'text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)] hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)]'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                language === 'en'
                  ? 'bg-[var(--color-primary)] text-white dark:bg-[var(--color-primary-dark)]'
                  : 'text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)] hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)]'
              }`}
            >
              EN
            </button>
          </div>

          <div
            role="group"
            aria-label={language === 'es' ? 'Tema de la página' : 'Page theme'}
            className="inline-flex items-center gap-0.5 rounded-lg border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-surface-light)] dark:bg-[var(--color-surface-dark)] p-0.5"
          >
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              aria-pressed={theme === 'dark'}
              aria-label={language === 'es' ? 'Tema oscuro' : 'Dark theme'}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                theme === 'dark'
                  ? 'bg-[var(--color-primary-dark)] text-white'
                  : 'text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)] hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)]'
              }`}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{language === 'es' ? 'Oscuro' : 'Dark'}</span>
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              aria-pressed={theme === 'light'}
              aria-label={language === 'es' ? 'Tema claro' : 'Light theme'}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                theme === 'light'
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)] hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)]'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{language === 'es' ? 'Claro' : 'Light'}</span>
            </button>
          </div>

          <a
            href="#descargar"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] dark:bg-[var(--color-primary-dark)] dark:hover:bg-[var(--color-primary-hover-dark)] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
          >
            {nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
}

