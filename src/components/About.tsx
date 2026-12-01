import { TrendingUp, Database, BarChart3, Lightbulb, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Reveal, ScrollText } from './fx/Reveal';
import { SectionLabel } from './SectionLabel';

const strengths = [
  { icon: BarChart3, titleKey: 'about.strength1.title', descKey: 'about.strength1.desc' },
  { icon: Database, titleKey: 'about.strength2.title', descKey: 'about.strength2.desc' },
  { icon: TrendingUp, titleKey: 'about.strength3.title', descKey: 'about.strength3.desc' },
  { icon: Lightbulb, titleKey: 'about.strength4.title', descKey: 'about.strength4.desc' },
];

export function About() {
  const { t } = useApp();

  return (
    <section id="about" className="sheet relative mx-2 rounded-[2rem] px-5 py-28 md:mx-4 md:rounded-[3rem] md:px-10 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <SectionLabel sheet index="01">{t('about.title')}</SectionLabel>

        <ScrollText
          text={t('about.intro1')}
          className="max-w-6xl text-3xl font-light leading-[1.15] tracking-tight md:text-5xl lg:text-6xl"
        />

        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-[1fr_2fr]">
          <Reveal className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
            {'// approach'}
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-2xl text-lg leading-relaxed text-ink/70 md:text-xl">
              {t('about.intro2')}
            </p>
          </Reveal>
        </div>

        {/* Strengths — interactive index rows */}
        <ul className="mt-20 border-t border-ink/15 md:mt-28">
          {strengths.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.li
                key={s.titleKey}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden border-b border-ink/15"
              >
                {/* fill sweep */}
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-signal transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100" />
                <div className="relative grid grid-cols-[auto_1fr_auto] items-center gap-5 py-7 transition-colors duration-500 group-hover:text-ink md:gap-10 md:py-9">
                  <span className="font-mono text-xs text-ink/40 group-hover:text-ink">0{i + 1}</span>
                  <div className="md:grid md:grid-cols-2 md:items-center md:gap-10">
                    <h3 className="text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-3 md:text-4xl">
                      {t(s.titleKey)}
                    </h3>
                    <p className="mt-2 text-sm text-ink/60 group-hover:text-ink/80 md:mt-0 md:text-base">
                      {t(s.descKey)}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-current/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-signal">
                    <Icon className="h-4 w-4 group-hover:hidden" />
                    <ArrowUpRight className="hidden h-4 w-4 group-hover:block" />
                  </span>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
