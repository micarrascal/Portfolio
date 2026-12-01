import { ArrowUp, Linkedin, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Marquee } from './fx/Marquee';
import { scrollToTop } from './fx/smoothScroll';

export function Footer() {
  const { t, language } = useApp();
  const es = language === 'es';

  return (
    <footer className="relative overflow-hidden bg-ink pt-20 text-paper">
      <div className="mx-auto grid max-w-[1480px] gap-10 px-5 md:grid-cols-3 md:px-10">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/40">{t('footer.role')}</div>
          <p className="mt-3 max-w-xs text-sm text-paper/60">{t('hero.tagline')}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <a href="mailto:contact.isabelcarrascal@gmail.com" className="flex items-center gap-2 text-paper/70 transition-colors hover:text-signal">
            <Mail className="h-4 w-4" /> contact.isabelcarrascal@gmail.com
          </a>
          <a href="https://linkedin.com/in/isabelcarrascal" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-paper/70 transition-colors hover:text-signal">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
        </div>
        <div className="flex md:justify-end">
          <button
            onClick={scrollToTop}
            className="group flex h-fit items-center gap-3 rounded-full border border-paper/15 py-2 pl-5 pr-2 text-sm transition-colors hover:border-signal"
          >
            {es ? 'Volver arriba' : 'Back to top'}
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:-translate-y-1 group-hover:bg-signal">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>

      <Marquee baseVelocity={-1} className="mt-16 select-none">
        <span className="pr-[4vw] text-[18vw] font-semibold leading-[0.9] tracking-[-0.06em]">
          Isabel <span className="font-serif font-normal italic text-signal">Carrascal</span>
        </span>
        <span className="pr-[4vw] text-[12vw] text-signal">✦</span>
      </Marquee>

      <div className="mx-auto flex max-w-[1480px] flex-wrap justify-between gap-2 border-t border-paper/10 px-5 py-6 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/40 md:px-10">
        <span>© {new Date().getFullYear()} {t('hero.title')}. {t('footer.copyright')}</span>
        <span>{es ? 'Diseñado con datos y movimiento' : 'Designed with data & motion'}</span>
      </div>
    </footer>
  );
}
