'use client';
// Menu grid with category tabs. All dishes are in the HTML from the server;
// the tabs only filter what is shown.
import Image from 'next/image';
import { useState } from 'react';
import { type Category, type Dish, TAG_LABEL, photo } from '@/lib/menu';

export default function MenuSection({ categories, dishes }: { categories: Category[]; dishes: Dish[] }) {
  const [active, setActive] = useState('all');
  const tabs = [{ id: 'all', name: 'All dishes' }, ...categories];
  const shown = active === 'all' ? dishes : dishes.filter(d => d.category === active);

  return (
    <>
      <div className="tabs reveal" role="tablist" aria-label="Menu categories">
        {tabs.map(t => (
          <button key={t.id} role="tab" aria-selected={t.id === active} onClick={() => setActive(t.id)}>{t.name}</button>
        ))}
      </div>
      <div className="dishes" key={active}>
        {shown.map((d, i) => (
          <article className="card" key={d.name} style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}>
            <div className="ph"><Image src={photo(d.image)} alt={d.name} fill sizes="200px" /></div>
            <h3>{d.name}</h3>
            {d.note && <p>{d.note}</p>}
            <span className={`tag ${d.style}`}>{TAG_LABEL[d.style]}</span>
          </article>
        ))}
      </div>
    </>
  );
}
