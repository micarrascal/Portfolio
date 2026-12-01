import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const KEY = 'ic-intro-seen';

/**
 * Intro curtain: a 00→100 counter while the page "loads its data",
 * then the panel lifts away. Shown once per browser session.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem(KEY);
  });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!show) { onDone(); return; }
    const start = performance.now();
    const total = 1500;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => {
        sessionStorage.setItem(KEY, '1');
        setShow(false);
        onDone();
      }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-ink p-6 text-paper md:p-10"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex justify-between font-mono text-xs uppercase tracking-[0.2em] text-paper/50">
            <span>Isabel Carrascal</span>
            <span>Data · BI · Analytics</span>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="max-w-xs font-mono text-xs uppercase leading-relaxed tracking-[0.2em] text-paper/50">
              <div>&gt; loading datasets<span className="animate-blink">_</span></div>
              <div className="mt-1 h-px w-full bg-paper/10">
                <div className="h-px bg-signal" style={{ width: `${count}%` }} />
              </div>
            </div>
            <div className="font-sans text-[22vw] font-light leading-[0.8] tracking-tighter tabular-nums md:text-[14vw]">
              {String(count).padStart(2, '0')}
              <span className="font-serif italic text-signal">%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
