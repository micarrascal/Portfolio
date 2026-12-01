import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { useApp } from '../context/AppContext';
import { DataField } from './fx/DataField';
import { SplitLetters } from './fx/Reveal';
import { Magnetic } from './fx/Magnetic';
import { scrollToId } from './fx/smoothScroll';

const ease = [0.22, 1, 0.36, 1] as const;

const WORDS = {
  en: ['raw data', 'messy SQL', 'open datasets', 'KPIs', 'spreadsheets'],
  es: ['datos crudos', 'SQL caótico', 'datos abiertos', 'KPIs', 'hojas de cálculo'],
};

function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          className="inline-block whitespace-nowrap font-serif italic text-signal"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Circular text badge that spins around the portrait. */
function PortraitBadge({ label }: { label: string }) {
  const text = `${label} • ${label} • `;
  return (
    <div className="relative h-36 w-36 shrink-0 md:h-44 md:w-44" data-cursor="hi!">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow text-ink dark:text-paper">
        <defs>
          <path id="ring" d="M100,100 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0" />
        </defs>
        <text className="fill-current font-mono uppercase" style={{ fontSize: 10.5, letterSpacing: '0.18em' }}>
          <textPath href="#ring" textLength="535">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-[18%] overflow-hidden rounded-full ring-1 ring-ink/10 dark:ring-paper/10">
        <img
          src="./foto_isabel.JPG"
          alt="Isabel Carrascal – BI Developer and Analytics Expert"
          className="h-full w-full scale-110 object-cover grayscale transition-all duration-700 hover:scale-100 hover:grayscale-0"
        />
      </div>
      <span className="absolute right-[14%] top-[14%] h-3 w-3 rounded-full bg-acid shadow-[0_0_0_4px_var(--color-ink)]">
        <span className="absolute inset-0 animate-ping rounded-full bg-acid" />
      </span>
    </div>
  );
}

export function Hero({ ready = true }: { ready?: boolean }) {
  const { t, theme, language } = useApp();
  const es = language === 'es';
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const appear = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease, delay },
  });

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-paper text-ink dark:bg-ink dark:text-paper"
    >
      {/* Living data terrain */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 2, delay: 0.3 }}
      >
        <DataField dark={theme === 'dark'} />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-paper via-paper/40 to-transparent dark:from-ink dark:via-ink/30" style={{ height: '55%' }} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-paper to-transparent dark:from-ink" />

      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 pb-6 pt-24 md:px-10 md:pt-28">
        {/* Top meta row */}
        <motion.div {...appear(0.1)} className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60 dark:text-paper/60">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-acid" />
            {t('nav.available')}
          </span>
          <span className="hidden md:inline">{t('hero.tagline')}</span>
          <span>{es ? 'Portafolio' : 'Portfolio'} © {new Date().getFullYear()}</span>
        </motion.div>

        {/* Giant name */}
        <motion.h1 style={{ y: nameY }} className="mt-8 select-none md:mt-6">
          <span className="block text-[19vw] font-semibold leading-[0.82] tracking-[-0.055em] md:text-[min(13.5vw,22vh)]">
            <SplitLetters text="Isabel" play={ready} delay={0.15} />
          </span>
          <span className="block text-right text-[19vw] leading-[0.9] tracking-[-0.03em] md:-mt-[1vw] md:text-[min(13.5vw,22vh)]">
            <SplitLetters text="Carrascal" play={ready} delay={0.35} className="font-serif italic font-normal" />
          </span>
        </motion.h1>

        {/* Bottom row */}
        <div className="mt-auto grid items-end gap-8 pt-8 md:grid-cols-[1fr_auto] md:gap-12">
          <div className="max-w-2xl">
            <motion.p {...appear(0.9)} className="text-2xl font-light leading-snug tracking-tight md:text-4xl">
              {t('hero.subtitle')} — {es ? 'convierto' : 'turning'}{' '}
              <RotatingWord words={WORDS[language]} />{' '}
              <br className="hidden md:block" />
              {es ? 'en decisiones.' : 'into decisions.'}
            </motion.p>
            <motion.p {...appear(1.05)} className="mt-5 max-w-xl text-sm leading-relaxed text-ink/65 dark:text-paper/60 md:text-base">
              {t('hero.description')}
            </motion.p>
            <motion.div {...appear(1.2)} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <button
                  onClick={() => scrollToId('projects')}
                  className="group flex items-center gap-3 rounded-full bg-signal py-3 pl-6 pr-3 font-medium text-ink transition-colors hover:bg-acid"
                >
                  {t('hero.cta.projects')}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-[-45deg]">
                    <ArrowDownRight className="h-4 w-4" />
                  </span>
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  onClick={() => scrollToId('contact')}
                  className="group flex items-center gap-2 rounded-full border border-ink/20 px-6 py-[18px] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper dark:border-paper/25 dark:hover:border-paper dark:hover:bg-paper dark:hover:text-ink"
                >
                  {t('hero.cta.contact')}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
            animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
            transition={{ duration: 1.2, ease, delay: 0.7 }}
            className="hidden justify-self-end md:block"
          >
            <PortraitBadge label={t('nav.available')} />
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div {...appear(1.5)} className="mt-8 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ink/50 dark:text-paper/50">
          <span className="hidden md:inline">{es ? 'Mueve el cursor sobre los datos' : 'Move your cursor over the data'}</span>
          <span className="flex items-center gap-3">
            Scroll
            <span className="relative block h-8 w-px overflow-hidden bg-current/20">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-signal"
                animate={{ y: ['-100%', '200%'] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
