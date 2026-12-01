import { Reveal } from './fx/Reveal';

/** Small editorial index label, e.g. "(02) — Toolkit" with a hairline. */
export function SectionLabel({ index, children, sheet = false }: { index: string; children: React.ReactNode; sheet?: boolean }) {
  return (
    <Reveal y={16} className={`mb-10 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.25em] md:mb-14 ${sheet ? 'text-ink/50' : 'text-ink/50 dark:text-paper/50'}`}>
      <span className="text-signal">({index})</span>
      <span>{children}</span>
      <span className="h-px flex-1 bg-current opacity-30" />
    </Reveal>
  );
}
