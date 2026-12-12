import { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import {
  GITHUB_REPO_URL,
  RELEASE_TAG,
  type LocalizedContent
} from '../data/quicklinkContent';

interface FAQSectionProps {
  copy: LocalizedContent['faqSection'];
}

export function FAQSection({ copy }: FAQSectionProps) {
  const [openId, setOpenId] = useState<string | null>(copy.items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-t border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]"
              style={{ textWrap: 'balance' }}
            >
              {copy.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
              {copy.subtitle}
            </p>
            <a
              href={`${GITHUB_REPO_URL}/releases/tag/${RELEASE_TAG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] dark:text-[var(--color-accent-text-dark)] hover:underline underline-offset-4"
            >
              <span>GitHub Releases · {RELEASE_TAG}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="divide-y divide-[var(--color-border-light)] dark:divide-[var(--color-border-dark)] border-y border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] lg:col-span-8">
            {copy.items.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => toggle(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] dark:focus-visible:outline-[var(--color-primary-dark)]"
                  >
                    <span className="font-display text-base md:text-lg font-semibold text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen ? (
                    <div id={`faq-answer-${faq.id}`} className="pb-5 pr-8">
                      <p className="max-w-3xl text-sm md:text-base leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark-light)]">
                        {faq.answer}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
