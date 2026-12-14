'use client';
// The hero plate: turns to the next dish every few seconds.
// Thumbnails around the plate jump to a dish; hovering pauses the rotation.
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { type Dish, TAG_LABEL, photo } from '@/lib/menu';

const ROTATE_MS = 3800;

export default function HeroCarousel({ dishes }: { dishes: Dish[] }) {
  // One state object, so "current" and "previous" always change together
  const [{ now, prev }, setSlide] = useState({ now: 0, prev: -1 });
  const paused = useRef(false);

  const show = useCallback((i: number) => {
    setSlide(s => (s.now === i ? s : { now: i, prev: s.now }));
  }, []);

  useEffect(() => {
    // Respect visitors who asked their device for less motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (!paused.current && !document.hidden) setSlide(s => ({ now: (s.now + 1) % dishes.length, prev: s.now }));
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [dishes.length]);

  const dish = dishes[now];
  return (
    <div className="hero-stage" aria-roledescription="carousel" aria-label="Featured dishes"
         onMouseEnter={() => { paused.current = true; }} onMouseLeave={() => { paused.current = false; }}>
      <div className="ring" />
      <div className="plate">
        {dishes.map((d, i) => (
          <div key={d.name} className={`dish${i === now ? ' on' : ''}${i === prev ? ' out' : ''}`}>
            <Image src={photo(d.image)} alt={d.name} fill sizes="(max-width: 960px) 80vw, 460px" priority={i === 0} />
          </div>
        ))}
      </div>
      {/* key={now} replays the pop animation each time the dish changes */}
      <div className="caption swap" key={now} aria-live="polite">
        <b>{dish.name}</b><span className={`tag ${dish.style}`}>{TAG_LABEL[dish.style]}</span>
      </div>
      <div className="thumbs" role="tablist">
        {dishes.map((d, i) => {
          // Spread the thumbnails on a circle; the half-step offset keeps the bottom clear
          const a = ((i + 0.5) / dishes.length) * 2 * Math.PI - Math.PI / 2;
          return (
            <button key={d.name} role="tab" aria-selected={i === now} aria-label={`Show ${d.name}`}
                    className={`thumb${i === now ? ' on' : ''}`} onClick={() => show(i)}
                    style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}>
              <Image src={photo(d.image)} alt="" fill sizes="80px" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
