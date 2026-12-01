import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useApp } from '../context/AppContext';

export function Navigation() {
  const { theme, toggleTheme, language, toggleLanguage } = useApp();
  const location = useLocation();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 300);
    setScrolled(y > 40);
  });

  const links = [
    { to: '/projects', label: language === 'es' ? 'Proyectos' : 'Projects' },
    { to: '/dashboards', label: 'Dashboards' },
  ];

  const linkBase = 'relative rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors md:px-4';

  return (
    <motion.nav
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-4"
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`flex w-full max-w-6xl items-center justify-between gap-2 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-all duration-500 md:px-3 ${
          scrolled
            ? 'border-ink/10 bg-paper/75 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.25)] dark:border-paper/10 dark:bg-ink/70'
            : 'border-transparent bg-transparent'
        }`}
      >
        <Link
          to="/"
          className="group flex items-center gap-2 rounded-full py-1 pl-2 pr-3 text-ink dark:text-paper"
          aria-label="Home"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-[360deg] dark:bg-paper dark:text-ink">
            <span className="font-serif text-base italic leading-none">ic</span>
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] opacity-60 sm:inline">
            Isabel Carrascal
          </span>
        </Link>

        <div className="flex items-center gap-0.5 text-ink/60 dark:text-paper/60">
          <a
            href="https://blogisabelcarrascal.wordpress.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkBase} hidden hover:text-ink dark:hover:text-paper sm:inline-block`}
          >
            Blog
          </a>
          {links.map((l) => {
            const active = location.pathname === l.to;
            return (
              <Link key={l.to} to={l.to} className={`${linkBase} ${active ? 'text-paper dark:text-ink' : 'hover:text-ink dark:hover:text-paper'}`}>
                {active && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-ink dark:bg-paper" />
                )}
                {l.label}
              </Link>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            onClick={toggleLanguage}
            className="relative flex h-9 items-center rounded-full border border-ink/10 px-1 font-mono text-[11px] uppercase dark:border-paper/15"
            aria-label="Toggle language"
          >
            {(['en', 'es'] as const).map((l) => (
              <span key={l} className={`relative z-10 px-2 py-1 transition-colors ${language === l ? 'text-paper dark:text-ink' : 'text-ink/50 dark:text-paper/50'}`}>
                {language === l && (
                  <motion.span layoutId="lang-pill" className="absolute inset-0 -z-10 rounded-full bg-ink dark:bg-paper" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                )}
                {l}
              </span>
            ))}
          </button>
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink transition-colors hover:bg-ink hover:text-paper dark:border-paper/15 dark:text-paper dark:hover:bg-paper dark:hover:text-ink"
            aria-label="Toggle theme"
          >
            <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </motion.span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
