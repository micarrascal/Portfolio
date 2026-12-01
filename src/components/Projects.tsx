import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useApp } from '../context/AppContext';
import { ParticleText } from './ParticleText';
import { MiniViz } from './fx/MiniViz';
import { Reveal } from './fx/Reveal';
import { SectionLabel } from './SectionLabel';

// Only real-data projects are featured here for now. The other project
// pages (customer-rfm, marketing-attribution, credito-hipotecario,
// endeudamiento, consumo-inflacion) still use fabricated placeholder
// numbers and are intentionally left out of this grid until they're
// rebuilt on real open data too — see PAUSED_PROJECTS below.
const projects = [
  {
    id: 1, path: '/project/ecommerce-revenue',
    titleKey: 'project1.title', descKey: 'project1.desc',
    impactKey: 'project1.impact', categoryKey: 'project1.category',
    tags: ['Python', 'pandas', 'Real Open Data'],
    viz: 'revenue' as const,
    vizLabel: { en: 'Monthly revenue · UK retailer', es: 'Ingresos mensuales · retailer UK' },
  },
  {
    id: 7, path: '/real-estate',
    titleKey: 'project7.title', descKey: 'project7.desc',
    impactKey: 'project7.impact', categoryKey: 'project7.category',
    tags: ['Python', 'GeoJSON', 'Choropleth Map'],
    viz: 'prices' as const,
    vizLabel: { en: 'Price per m² · Bogotá localities', es: 'Precio por m² · localidades de Bogotá' },
  },
  {
    id: 8, path: '/colombia',
    titleKey: 'project8.title', descKey: 'project8.desc',
    impactKey: 'project8.impact', categoryKey: 'project8.category',
    tags: ['Python', 'DANE', 'Choropleth Map'],
    viz: 'inclusion' as const,
    vizLabel: { en: 'Financial inclusion · 33 departments', es: 'Inclusión financiera · 33 departamentos' },
  },
];

// Paused pending a real-data rebuild (same treatment as ecommerce-revenue):
// { id: 2, path: '/project/customer-rfm', titleKey: 'project2.title', ... },
// { id: 3, path: '/project/marketing-attribution', titleKey: 'project3.title', ... },
// { id: 4, path: '/project/credito-hipotecario', titleKey: 'project4.title', ... },
// { id: 5, path: '/project/endeudamiento', titleKey: 'project5.title', ... },
// { id: 6, path: '/project/consumo-inflacion', titleKey: 'project6.title', ... },

function ProjectCard({
  project, index, total, progress,
}: { project: (typeof projects)[number]; index: number; total: number; progress: MotionValue<number> }) {
  const { t, language } = useApp();
  const es = language === 'es';
  // As later cards stack on top, earlier ones shrink and dim slightly.
  const targetScale = 1 - (total - index - 1) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const dim = useTransform(progress, [index / total, 1], [0, (total - index - 1) * 0.18]);

  return (
    <div className="sticky top-0 flex h-[100svh] items-center justify-center" style={{ paddingTop: `${index * 22}px` }}>
      <motion.div style={{ scale }} className="relative w-full origin-top">
        <Link
          to={project.path}
          data-cursor={es ? 'Ver' : 'View'}
          className="group relative grid min-h-[72svh] w-full overflow-hidden rounded-[2rem] border border-paper/10 bg-ink-2 text-paper shadow-[0_-20px_80px_-30px_rgba(0,0,0,0.6)] md:grid-cols-[1.05fr_1fr] md:rounded-[2.5rem]"
        >
          {/* Text side */}
          <div className="relative z-10 flex flex-col justify-between gap-8 p-7 md:p-12">
            <div className="flex items-start justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/50">
              <span>{t(project.categoryKey)}</span>
              <span className="shrink-0 whitespace-nowrap text-signal">0{index + 1} / 0{total}</span>
            </div>
            <div>
              <h3 className="text-4xl font-medium leading-[0.95] tracking-tight transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1 md:text-6xl">
                {t(project.titleKey)}
              </h3>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-paper/60 md:text-base">
                {t(project.descKey)}
              </p>
            </div>
            <div className="space-y-5">
              <p className="border-l-2 border-acid pl-4 font-mono text-xs leading-relaxed text-acid md:text-sm">
                {t(project.impactKey)}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-paper/15 px-3 py-1 text-xs text-paper/70">{tag}</span>
                  ))}
                </div>
                <span className="flex items-center gap-2 text-sm font-medium">
                  {t('projects.view')}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-signal text-ink transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Viz side */}
          <div className="relative flex flex-col border-t border-paper/10 bg-ink p-7 md:border-l md:border-t-0 md:p-10">
            <div className="mb-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">
              <span>{project.vizLabel[language]}</span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-acid" /> {es ? 'datos reales' : 'real data'}
              </span>
            </div>
            <div className="h-56 flex-1 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03] md:h-auto md:min-h-[280px]">
              <MiniViz kind={project.viz} />
            </div>
          </div>

          <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-ink" />
        </Link>
      </motion.div>
    </div>
  );
}

export function Projects() {
  const { t } = useApp();
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });

  return (
    <section id="projects" className="relative bg-paper px-4 pt-28 text-ink dark:bg-ink dark:text-paper md:px-10 md:pt-40">
      <div className="mx-auto max-w-[1400px]">
        <SectionLabel index="03">{t('projects.title')}</SectionLabel>

        <div className="h-28 md:h-44">
          <ParticleText text="Projects" fontSize={190} revealOnScroll className="h-full w-full" />
        </div>
        <Reveal className="mx-auto mt-6 max-w-2xl text-center text-lg text-ink/60 dark:text-paper/55">
          {t('projects.subtitle')}
        </Reveal>

        <div ref={stackRef} className="relative mt-10">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} total={projects.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
