import { motion } from 'motion/react';
import { FEATURES, USAGE_STEPS } from '../data/quicklinkContent';

const EASE = [0.16, 1, 0.3, 1] as const;

export function WorkflowSection() {
  return (
    <>
      <section
        id="que-hace"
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
              Todo lo que necesitas para usar AppImage a diario
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
              Olvídate de buscar archivos sueltos en tu carpeta de descargas o crear accesos directos a mano.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {FEATURES.map((feature, index) => (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: EASE }}
                whileHover={{ y: -2 }}
                className={`${
                  feature.wide ? 'md:col-span-2' : ''
                } rounded-2xl border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-surface-light)]/70 dark:bg-[var(--color-surface-dark)] p-6 md:p-8 transition-colors`}
              >
                <p className="font-mono text-xs tabular-nums text-[var(--color-primary)] dark:text-[var(--color-accent-dark)]">
                  {feature.index}
                </p>
                <h3 className="mt-2 font-display text-xl md:text-2xl font-bold text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]">
                  {feature.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm md:text-base leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark-light)]">
                  {feature.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="como-funciona"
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
              Simple desde el primer clic
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
              Cinco botones claros en una sola ventana para tener tus programas bajo control.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {USAGE_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.06, ease: EASE }}
                whileHover={{ y: -2 }}
                className="rounded-2xl border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-surface-light)]/50 dark:bg-[var(--color-surface-dark)]/80 p-6 md:p-7 transition-colors"
              >
                <p className="font-mono text-sm font-medium tabular-nums text-[var(--color-primary)] dark:text-[var(--color-accent-dark)]">
                  {step.number}
                </p>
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
