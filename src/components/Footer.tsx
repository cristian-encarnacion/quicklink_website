import {
  GITHUB_REPO_URL,
  RELEASE_TAG,
  type LocalizedContent
} from '../data/quicklinkContent';

interface FooterProps {
  nav: LocalizedContent['nav'];
  copy: LocalizedContent['footer'];
}

export function Footer({ nav, copy }: FooterProps) {
  return (
    <footer className="border-t border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-extrabold tracking-tight text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]">
            QuickLink
          </p>
          <p className="mt-1 text-xs text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
            {copy.tagline} · {copy.licenseNote}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]"
        >
          <a
            href="#que-hace"
            className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {nav.features}
          </a>
          <a
            href="#como-funciona"
            className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {nav.workflow}
          </a>
          <a
            href="#descargar"
            className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {nav.install}
          </a>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.repoLabel}
          </a>
          <a
            href={`${GITHUB_REPO_URL}/releases/tag/${RELEASE_TAG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--color-text-light)] dark:hover:text-[var(--color-text-dark)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.releasesLabel}
          </a>
        </nav>
      </div>
    </footer>
  );
}
