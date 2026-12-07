import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: 'fuse-2',
    question: '¿Qué es FUSE 2 y por qué se menciona en QuickLink?',
    answer:
      'FUSE 2 es una biblioteca que permite ejecutar sistemas de archivos en espacio de usuario. Algunas distribuciones Linux modernas ya no la incluyen por defecto, lo que impide abrir ciertos archivos .AppImage. QuickLink detecta si falta FUSE 2 y ejecuta tus aplicaciones de forma compatible automáticamente, sin que tengas que instalar nada adicional.',
  },
  {
    id: 'rpm-deb-appimage',
    question: '¿Cuál es la diferencia entre RPM, DEB y AppImage?',
    answer:
      'El paquete RPM está pensado para Fedora y distribuciones compatibles con RPM (se instala con dnf). El paquete DEB sirve para Ubuntu, Debian, Linux Mint y derivadas (se instala con apt). El AppImage es universal para cualquier distribución Linux de 64 bits: solo le das permisos de ejecución y lo abres directamente, sin instalar paquetes.',
  },
  {
    id: 'desinstalacion',
    question: '¿Cómo desinstalo QuickLink?',
    answer:
      'Si lo instalaste con RPM, usa `sudo dnf remove quicklink`. Si lo hiciste con DEB, usa `sudo apt remove quicklink`. Si usaste el AppImage, simplemente borra el archivo. QuickLink también ofrece una opción Eliminar dentro de la app para borrar la copia organizada y su acceso en el menú tras confirmar.',
  },
  {
    id: 'requisitos',
    question: '¿Cuáles son los requisitos del sistema?',
    answer:
      'QuickLink requiere una distribución Linux de 64 bits. Para los paquetes RPM y DEB se necesita acceso de administrador (sudo) para la instalación. No se requiere modificar los archivos .AppImage originales, ya que QuickLink guarda una copia organizada en tu carpeta de aplicaciones. Funciona con o sin FUSE 2 instalado.',
  },
];

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="border-t border-[var(--color-border-light)] dark:border-[var(--color-border-dark)] py-20 md:py-24">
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
            Preguntas frecuentes
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]">
            Todo lo que necesitas saber antes de instalar QuickLink.
          </p>
        </motion.div>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="rounded-xl border border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-surface-light)] dark:bg-[var(--color-surface-dark)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors focus:outline-none"
                >
                  <h3
                    className="font-display text-lg font-semibold text-[var(--color-text-light)] dark:text-[var(--color-text-dark)]"
                  >
                    {faq.question}
                  </h3>
                  <span
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ease-in-out ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      className="w-5 h-5 text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark)]"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                </button>
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="border-t border-[var(--color-border-light)] dark:border-[var(--color-border-surface-dark)] bg-[var(--color-bg-light)] dark:bg-[var(--color-bg-dark)] px-6 py-4"
                    >
                      <p className="text-sm leading-relaxed text-[var(--color-muted-light)] dark:text-[var(--color-muted-dark-light)]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
