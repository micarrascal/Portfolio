import { useMemo, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import monthly from '../../data/ecommerce-monthly.json';
import bogota from '../../data/bogota-precios.json';
import bancarizacion from '../../data/bancarizacion.json';

const ease = [0.22, 1, 0.36, 1] as const;

/** Animated real-data line: e-commerce monthly revenue. */
function RevenueLine({ play }: { play: boolean }) {
  const { path, area, last } = useMemo(() => {
    const vals = (monthly as { revenue: number }[]).map((d) => d.revenue);
    const max = Math.max(...vals), min = Math.min(...vals);
    const pts = vals.map((v, i) => [
      10 + (i / (vals.length - 1)) * 380,
      190 - ((v - min) / (max - min)) * 150,
    ]);
    const path = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    return { path, area: `${path} L390,200 L10,200 Z`, last: pts[pts.length - 1] };
  }, []);

  return (
    <svg viewBox="0 0 400 210" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id="rv-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--color-signal)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[50, 100, 150, 200].map((y) => (
        <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.1" strokeDasharray="2 6" />
      ))}
      <motion.path d={area} fill="url(#rv-fill)" initial={{ opacity: 0 }} animate={play ? { opacity: 1 } : {}} transition={{ duration: 1.2, delay: 1 }} />
      <motion.path
        d={path} fill="none" stroke="var(--color-signal)" strokeWidth="2.5" strokeLinejoin="round"
        initial={{ pathLength: 0 }} animate={play ? { pathLength: 1 } : {}} transition={{ duration: 2.2, ease }}
      />
      <motion.circle
        cx={last[0]} cy={last[1]} r="5" fill="var(--color-acid)"
        initial={{ scale: 0 }} animate={play ? { scale: [0, 1.6, 1] } : {}} transition={{ delay: 2.1, duration: 0.6 }}
      />
    </svg>
  );
}

/** Bogotá localities as a price heat-strip (real price per m²). */
function PriceGrid({ play }: { play: boolean }) {
  const items = useMemo(() => {
    const rows = (bogota as { localidad: string; precio_m2: number }[]).slice().sort((a, b) => b.precio_m2 - a.precio_m2);
    const max = rows[0].precio_m2, min = rows[rows.length - 1].precio_m2;
    return rows.map((r) => ({ ...r, t: (r.precio_m2 - min) / (max - min) }));
  }, []);

  return (
    <div className="grid h-full w-full grid-cols-5 gap-1.5">
      {items.map((d, i) => (
        <motion.div
          key={d.localidad}
          className="group/cell relative flex items-end overflow-hidden rounded-md p-1.5"
          style={{ background: `color-mix(in oklab, var(--color-signal) ${Math.round(15 + d.t * 85)}%, var(--color-signal-2) ${Math.round((1 - d.t) * 40)}%)` }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={play ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, ease, delay: 0.3 + i * 0.04 }}
        >
          <span className="truncate font-mono text-[9px] leading-tight text-white/90">{d.localidad}</span>
        </motion.div>
      ))}
    </div>
  );
}

/** Colombian departments ranked by financial inclusion (real %). */
function InclusionBars({ play }: { play: boolean }) {
  const vals = useMemo(
    () => Object.entries(bancarizacion as Record<string, number>).sort((a, b) => b[1] - a[1]),
    [],
  );
  return (
    <div className="flex h-full w-full items-end gap-[3px]">
      {vals.map(([name, v], i) => (
        <motion.div
          key={name}
          title={`${name}: ${v}%`}
          className="flex-1 origin-bottom rounded-t-sm"
          style={{
            height: `${v}%`,
            background: `linear-gradient(to top, var(--color-signal-2), ${i < 3 ? 'var(--color-acid)' : 'var(--color-signal)'})`,
          }}
          initial={{ scaleY: 0 }}
          animate={play ? { scaleY: 1 } : {}}
          transition={{ duration: 1, ease, delay: 0.2 + i * 0.03 }}
        />
      ))}
    </div>
  );
}

export function MiniViz({ kind }: { kind: 'revenue' | 'prices' | 'inclusion' }) {
  const ref = useRef<HTMLDivElement>(null);
  const play = useInView(ref, { once: true, margin: '-15% 0px' });
  return (
    <div ref={ref} className="h-full w-full">
      {kind === 'revenue' && <RevenueLine play={play} />}
      {kind === 'prices' && <PriceGrid play={play} />}
      {kind === 'inclusion' && <InclusionBars play={play} />}
    </div>
  );
}
