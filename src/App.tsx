import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WorkflowSection } from './components/WorkflowSection';
import { InstallSection } from './components/InstallSection';
import { Footer } from './components/Footer';
import { FAQSection } from './components/FAQSection';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const stored = localStorage.getItem('quicklink-theme');
    if (stored === 'light' || stored === 'dark') {
      setTheme(stored);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    localStorage.setItem('quicklink-theme', theme);
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--color-bg-light)] text-[var(--color-text-light)] dark:bg-[var(--color-bg-dark)] dark:text-[var(--color-text-dark)] transition-colors duration-200">
        <Header />
        <main>
          <a
            href="#inicio"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--color-primary)] focus:text-white focus:rounded focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-primary)] dark:focus:bg-[var(--color-primary-dark)]"
          >
            Saltar al contenido
          </a>
          <HeroSection theme={theme} onThemeChange={setTheme} />
          <WorkflowSection />
          <InstallSection />
          <FAQSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
