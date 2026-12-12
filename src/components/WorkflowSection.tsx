import { motion } from 'motion/react';
import type { LocalizedContent } from '../data/quicklinkContent';

interface WorkflowSectionProps {
  features: LocalizedContent['featuresSection'];
  workflow: LocalizedContent['workflowSection'];
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function WorkflowSection({ features, workflow }: WorkflowSectionProps) {
  return (
    <>
      <section
        id="que-hace"
        className="border-t border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] py-24 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="max-w-2xl"
          >
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]"
              style={{ textWrap: 'balance' }}
            >
              {features.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
              {features.subtitle}
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.items.map((feature, index) => (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: index * 0.04, ease: EASE }}
                className={`${
                  feature.wide ? 'md:col-span-2' : ''
                } rounded-2xl border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-surface-light)] dark:bg-[var(--color-surface-dark)] p-7 md:p-8 shadow-[0_12px_32px_-16px_rgba(15,23,42,0.07)] dark:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.45)]`}
              >
                <p className="font-mono text-xs font-semibold tabular-nums text-[var(--color-primary)] dark:text-[var(--color-accent-text-dark)]">
                  {feature.index}
                </p>
                <h3 className="mt-3 font-display text-xl md:text-2xl font-bold tracking-tight text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]">
                  {feature.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm md:text-base leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark-light)]">
                  {feature.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="como-funciona"
        className="border-t border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] py-24 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="max-w-2xl"
          >
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]"
              style={{ textWrap: 'balance' }}
            >
              {workflow.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
              {workflow.subtitle}
            </p>
          </motion.div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {workflow.steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: index * 0.05, ease: EASE }}
                className="relative border-t border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] pt-6"
              >
                <span className="font-mono text-sm font-semibold tabular-nums text-[var(--color-primary)] dark:text-[var(--color-accent-text-dark)]">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm md:text-base leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark-light)]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
