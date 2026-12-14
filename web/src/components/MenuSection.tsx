'use client';
// Menu grid with category tabs. All dishes are in the HTML from the server;
// the tabs only filter what is shown.
import Image from 'next/image';
import { useRef, useState } from 'react';
import { cart, useCart } from '@/lib/cart';
import { CheckIcon, PlusIcon } from './Icons';
import { type Category, type Dish, TAG_LABEL, photo } from '@/lib/menu';

export default function MenuSection({ categories, dishes }: { categories: Category[]; dishes: Dish[] }) {
  const [active, setActive] = useState('all');
  const { items } = useCart();
  const [toast, setToast] = useState<string | null>(null);   // "Ndolé added" message
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function toggle(name: string) {
    const adding = !items.includes(name);
    cart.toggle(name);
    clearTimeout(timer.current);
    setToast(adding ? name : null);
    if (adding) timer.current = setTimeout(() => setToast(null), 2600);
  }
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
            {items.includes(d.name)
              ? <button className="add on" onClick={() => toggle(d.name)} aria-pressed="true"><CheckIcon /> Added</button>
              : <button className="add" onClick={() => toggle(d.name)} aria-pressed="false"><PlusIcon /> Add to cart</button>}
          </article>
        ))}
      </div>
      <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">
        {toast && <><span>✓ <b>{toast}</b> added</span><button onClick={() => { setToast(null); cart.open(); }}>View cart</button></>}
      </div>
    </>
  );
}
