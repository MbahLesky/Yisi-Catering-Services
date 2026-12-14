'use client';
// Fades sections in as they scroll into view, and counts the About numbers up.
// It renders nothing: it only watches elements marked className="reveal".
import { useEffect } from 'react';

export default function Reveal() {
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('js'); // hide .reveal items only once JS is running

    const countUp = (box: Element) => box.querySelectorAll<HTMLElement>('[data-to]').forEach(el => {
      const to = Number(el.dataset.to);
      if (calm) { el.textContent = String(to); return; }
      const start = performance.now();
      const step = (t: number) => {
        const p = Math.min((t - start) / 1200, 1);
        el.textContent = String(Math.round(to * (1 - (1 - p) ** 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });

    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      if (e.target.matches('.stats')) countUp(e.target);
      io.unobserve(e.target);
    }), { threshold: 0.15 });

    document.querySelectorAll<HTMLElement>('.reveal').forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
