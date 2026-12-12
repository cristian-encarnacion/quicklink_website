import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WorkflowSection } from './components/WorkflowSection';
import { InstallSection } from './components/InstallSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import {
  SITE_CONTENT,
  type SiteLanguage,
  type ThemeMode
} from './data/quicklinkContent';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [language, setLanguage] = useState<SiteLanguage>('es');

  useEffect(() => {
    const storedTheme = localStorage.getItem('quicklink-theme');
    if (storedTheme === 'light' || storedTheme === 'dark') {
      setTheme(storedTheme);
    }

    const storedLang = localStorage.getItem('quicklink-lang');
    if (storedLang === 'es' || storedLang === 'en') {
      setLanguage(storedLang);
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

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('quicklink-lang', language);
  }, [language]);

  const content = SITE_CONTENT[language];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--color-bg-light)] text-[var(--color-text-light)] dark:bg-[var(--color-bg-dark)] dark:text-[var(--color-text-dark)] transition-colors duration-200">
        <Header
          nav={content.nav}
          theme={theme}
          onThemeChange={setTheme}
          language={language}
          onLanguageChange={setLanguage}
        />
        <main>
          <a
            href="#inicio"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--color-primary)] focus:text-white focus:rounded focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-primary)] dark:focus:bg-[var(--color-primary-dark)]"
          >
            {language === 'es' ? 'Saltar al contenido' : 'Skip to content'}
          </a>
          <HeroSection
            theme={theme}
            onThemeChange={setTheme}
            language={language}
            copy={content.hero}
          />
          <WorkflowSection
            features={content.featuresSection}
            workflow={content.workflowSection}
          />
          <InstallSection copy={content.installSection} />
          <FAQSection copy={content.faqSection} />
        </main>
        <Footer nav={content.nav} copy={content.footer} />
      </div>
    </MotionConfig>
  );
}
