import { BarChart4, Database, TrendingUp, PieChart } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Marquee } from './fx/Marquee';
import { spotlight } from './fx/Spotlight';
import { SectionLabel } from './SectionLabel';

const skillCategories = [
  { icon: BarChart4, titleKey: 'skills.bi.title', skills: ['Power BI', 'Tableau', 'Looker', 'Sigma', 'Metabase'] },
  { icon: Database, titleKey: 'skills.data.title', skills: ['SQL', 'Python', 'Snowflake', 'BigQuery', 'dbt'] },
  { icon: TrendingUp, titleKey: 'skills.analytics.title', skills: ['KPIs & Metrics', 'Forecasting', 'Segmentation', 'A/B Testing'] },
  { icon: PieChart, titleKey: 'skills.ux.title', skills: ['Dashboard Design', 'Data Storytelling', 'Interactive Reports', 'Executive Summaries'] },
];

const rowA = ['Power BI', 'SQL', 'Python', 'Tableau', 'dbt', 'BigQuery', 'Looker'];
const rowB = ['Snowflake', 'Forecasting', 'Storytelling', 'Metabase', 'A/B Testing', 'Sigma', 'KPIs'];

function Row({ items, outlineEvery }: { items: string[]; outlineEvery: number }) {
  return (
    <>
      {items.map((s, i) => (
        <span key={s} className="flex items-center">
          <span className={`px-6 text-6xl font-semibold tracking-tighter md:px-10 md:text-[8.5rem] md:leading-[1] ${i % outlineEvery === 1 ? 'text-outline font-serif italic font-normal' : ''}`}>
            {s}
          </span>
          <span className="text-3xl text-signal md:text-6xl">✦</span>
        </span>
      ))}
    </>
  );
}

export function Skills() {
  const { t } = useApp();

  return (
    <section className="relative overflow-hidden bg-paper py-28 text-ink dark:bg-ink dark:text-paper md:py-40">
      <div className="mx-auto max-w-[1480px] px-5 md:px-10">
        <SectionLabel index="02">{t('skills.title')}</SectionLabel>
      </div>

      {/* Scroll-velocity marquees */}
      <div className="relative py-10 md:py-16">
        <div className="-rotate-2">
          <Marquee baseVelocity={-1.6}><Row items={rowA} outlineEvery={2} /></Marquee>
        </div>
        {/* White tape crossing the first row */}
        <div className="relative z-10 -mx-4 mt-2 rotate-[2.5deg] bg-white py-2 text-ink shadow-[0_20px_60px_-20px_rgba(0,0,0,0.5)] md:mt-4 md:py-3">
          <Marquee baseVelocity={1.6}><Row items={rowB} outlineEvery={2} /></Marquee>
        </div>
      </div>

      {/* Bento */}
      <div className="mx-auto mt-20 grid max-w-[1480px] grid-cols-1 gap-3 px-5 md:mt-28 md:grid-cols-2 md:px-10 lg:grid-cols-4">
        {skillCategories.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={c.titleKey}
              onPointerMove={spotlight}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="spotlight group flex min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl border border-ink/10 bg-paper-2/60 p-7 dark:border-paper/10 dark:bg-ink-2"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-ink/40 dark:text-paper/40">0{i + 1}/04</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-signal transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110 dark:bg-paper/5">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <div>
                <h3 className="mb-5 text-2xl font-medium tracking-tight">{t(c.titleKey)}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {c.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-ink/15 px-3 py-1 text-xs font-medium transition-colors hover:border-signal hover:bg-signal hover:text-ink dark:border-paper/15"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
