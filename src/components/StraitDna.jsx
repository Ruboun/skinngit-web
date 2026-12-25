import React, { useEffect, useRef } from 'react';
import { createDnaPainter, dnaSpin } from '../lib/straitDna';

const makeCanvas = (w, h) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};

/**
 * The Strait DNA from the app: the same painter, showing a strong user.
 * Spins only while visible; one still frame under prefers-reduced-motion.
 */
export default function StraitDna({ label, className = '', level = 72, health = 0.9 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const ctx = el?.getContext('2d');
    if (!ctx) return;
    const painter = createDnaPainter(makeCanvas);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0, onScreen = false, last = 0, t = 0, rot = 0, w = 0, h = 0, dpr = 1;

    const frame = () => {
      if (!w || !h) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      painter.paint(ctx, {
        w, h, dpr, layout: 'card', rot, t, background: true, light: false,
        input: { level, health, bankrupt: false },
      });
    };
    const measure = () => {
      const r = el.getBoundingClientRect();
      w = Math.round(r.width);
      h = Math.round(r.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.max(1, Math.round(w * dpr));
      el.height = Math.max(1, Math.round(h * dpr));
      frame();
    };
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      rot += dt * dnaSpin(health, t);
      frame();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce.matches || !onScreen || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; start(); });
    io.observe(el);
    document.addEventListener('visibilitychange', start);
    reduce.addEventListener('change', start);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', start);
      reduce.removeEventListener('change', start);
    };
  }, [level, health]);

  return <canvas ref={ref} role="img" aria-label={label} className={className} />;
}
