import { useEffect, useRef } from 'react';

/**
 * A living "data terrain": a grid of points on a 3D plane whose height is
 * driven by layered waves (like a surface plot breathing in real time).
 * The cursor raises a peak in the surface — your pointer becomes a data spike.
 * Dependency-free canvas 2D with a hand-rolled perspective projection.
 */
export function DataField({ dark = true, className = '' }: { dark?: boolean; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const darkRef = useRef(dark);
  darkRef.current = dark;

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, dpr = 1;
    let cols = 0, rows = 0;
    const SPACING = 1; // world units between grid points
    let raf = 0;
    let visible = true;

    // mouse in normalised screen coords, smoothed
    const mouse = { x: 0.5, y: 0.6, tx: 0.5, ty: 0.6, active: 0, tactive: 0 };
    // scroll-driven camera tilt
    let scrollT = 0;

    function resize() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const small = w < 768;
      cols = small ? 44 : 84;
      rows = small ? 30 : 44;
    }
    resize();

    // Colours: interpolate from violet (low) → pink (mid) → acid (peaks)
    const LOW = [166, 123, 255];
    const MID = [255, 77, 148];
    const HIGH = [215, 255, 74];
    function colour(t: number, a: number) {
      const c = t < 0.6
        ? LOW.map((v, i) => v + (MID[i] - v) * (t / 0.6))
        : MID.map((v, i) => v + (HIGH[i] - v) * ((t - 0.6) / 0.4));
      return `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
    }

    function height(x: number, z: number, t: number) {
      return (
        Math.sin(x * 0.18 + t * 0.9) * 1.1 +
        Math.cos(z * 0.22 - t * 0.7) * 0.9 +
        Math.sin((x + z) * 0.09 + t * 0.5) * 1.4 +
        Math.sin(Math.hypot(x - cols / 2, z - rows * 0.4) * 0.25 - t * 1.4) * 0.5
      );
    }

    function draw(time: number) {
      const t = reduced ? 2 : time * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      mouse.active += (mouse.tactive - mouse.active) * 0.05;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const isDark = darkRef.current;
      const camH = 9 + scrollT * 6;          // camera height
      const camZ = -6;                       // camera distance behind the grid
      const focal = Math.min(w, h) * 1.05;
      const horizon = h * (0.34 - scrollT * 0.1);

      // Approximate the cursor's position on the plane (inverse projection, y≈0)
      const sy = mouse.y * h - horizon;
      const mz = sy > 4 ? (camH * focal) / sy + camZ : rows * 2;
      const mx = ((mouse.x * w - w / 2) * (mz - camZ)) / focal + (cols * SPACING) / 2;

      for (let j = rows - 1; j >= 0; j--) {      // back-to-front
        const z = j * SPACING * 1.15;
        const depth = z - camZ;
        const scale = focal / depth;
        const fade = Math.max(0, 1 - j / rows);
        for (let i = 0; i < cols; i++) {
          const x = i * SPACING;
          let y = height(i, j, t);
          // cursor peak (gaussian bump)
          const dx = x - mx, dz = z - mz;
          const d2 = dx * dx + dz * dz;
          y += mouse.active * 4.2 * Math.exp(-d2 / 14);

          const px = w / 2 + (x - (cols * SPACING) / 2) * scale;
          const py = horizon + (camH - y) * scale;
          if (px < -10 || px > w + 10 || py < -10 || py > h + 10) continue;

          const norm = Math.min(1, Math.max(0, (y + 3.5) / 8));
          const r = Math.max(0.4, scale * 0.06 * (0.6 + norm));
          const alpha = (0.15 + norm * 0.85) * (0.25 + fade * 0.75) * (isDark ? 1 : 0.9);
          ctx.fillStyle = colour(norm, alpha);
          ctx.fillRect(px - r, py - r, r * 2, r * 2);
        }
      }

      if (!reduced && visible) raf = requestAnimationFrame(draw);
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      const inside = nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1;
      if (inside) { mouse.tx = nx; mouse.ty = ny; }
      mouse.tactive = inside ? 1 : 0;
    };
    const onScroll = () => {
      const r = canvas.getBoundingClientRect();
      scrollT = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
    };
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was && !reduced) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    let rt: ReturnType<typeof setTimeout>;
    const onResize = () => { clearTimeout(rt); rt = setTimeout(() => { resize(); if (reduced) draw(0); }, 150); };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      clearTimeout(rt);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={`block h-full w-full ${className}`} />;
}
