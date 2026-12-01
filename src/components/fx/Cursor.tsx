import { useEffect, useRef, useState } from 'react';

const BARS = 5;
const MIN_H = 4;
const MAX_H = 36;
const SAMPLE_MS = 55;

/**
 * The cursor is a live bar chart: the L-shaped axes' origin is the exact
 * pointer position (the click hotspot), and the bars plot your recent mouse
 * speed — move fast and the chart spikes, stop and it settles.
 * Over links/buttons the bars turn lime; over [data-cursor] a label pill appears.
 * Fine pointers only; touch devices keep their native behaviour.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (fine && !reduced) setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = rootRef.current!;
    document.documentElement.classList.add('has-chart-cursor');

    const pos = { x: -100, y: -100, lastX: -100, lastY: -100 };
    let dist = 0;                    // distance travelled in current sample window
    const samples = Array(BARS).fill(0);
    const heights = Array(BARS).fill(MIN_H);
    let lastSample = performance.now();
    let hover = false, hidden = false, down = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX; pos.y = e.clientY;
      dist += Math.hypot(pos.x - pos.lastX, pos.y - pos.lastY);
      pos.lastX = pos.x; pos.lastY = pos.y;

      const target = e.target as HTMLElement | null;
      const overText = !!target?.closest('input, textarea, select, [contenteditable="true"]');
      hidden = overText;
      hover = !!target?.closest('a, button, [role="button"], label');
      const label = target?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? '';
      const el = labelRef.current!;
      if (el.textContent !== label) el.textContent = label;
      el.style.opacity = label ? '1' : '0';
      el.style.transform = label ? 'translateX(0) scale(1)' : 'translateX(-6px) scale(0.8)';
    };
    const onLeave = () => { hidden = true; };
    const onEnter = () => { hidden = false; };
    const onDown = () => { down = true; };
    const onUp = () => { down = false; };

    const frame = (now: number) => {
      if (now - lastSample > SAMPLE_MS) {
        samples.shift();
        samples.push(dist);
        dist = 0;
        lastSample = now;
      }
      root.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      root.style.opacity = hidden ? '0' : '1';

      for (let i = 0; i < BARS; i++) {
        // idle "breathing" so the chart never looks dead
        const idle = MIN_H + (Math.sin(now / 380 + i * 0.9) + 1) * 2.2;
        const target = Math.min(MAX_H, Math.max(idle, samples[i] * 0.55)) * (down ? 0.45 : hover ? 1.25 : 1);
        heights[i] += (target - heights[i]) * 0.25;
        const bar = barsRef.current[i]!;
        bar.style.height = `${heights[i].toFixed(1)}px`;
        const t = Math.min(1, heights[i] / MAX_H);
        bar.style.background = hover
          ? 'var(--color-acid)'
          : t > 0.75 ? 'var(--color-acid)' : t > 0.3 ? 'var(--color-signal)' : 'var(--color-signal-2)';
      }
      raf = requestAnimationFrame(frame);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-chart-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] transition-opacity duration-200"
      style={{ transform: 'translate3d(-100px,-100px,0)' }}
    >
      {/* origin dot = the real hotspot */}
      <span className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_0_1.5px_rgba(255,255,255,0.9)]" />
      {/* y-axis + x-axis */}
      <span className="absolute bottom-0 left-0 h-[40px] w-[1.5px] bg-signal/80" />
      <span className="absolute bottom-0 left-0 h-[1.5px] w-[50px] bg-signal/80" />
      {/* bars */}
      <div className="absolute bottom-[2px] left-[4px] flex items-end gap-[2px]">
        {Array.from({ length: BARS }, (_, i) => (
          <span
            key={i}
            ref={(el) => { barsRef.current[i] = el; }}
            className="block w-[7px] rounded-t-[1.5px]"
            style={{ height: MIN_H }}
          />
        ))}
      </div>
      {/* label pill */}
      <span
        ref={labelRef}
        className="absolute bottom-0 left-[58px] whitespace-nowrap rounded-full bg-acid px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink opacity-0 transition-all duration-300"
      />
    </div>
  );
}
