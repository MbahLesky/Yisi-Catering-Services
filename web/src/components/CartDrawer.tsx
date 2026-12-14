'use client';
// Slide-in cart panel: the dishes picked so far, then the event details form.
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { cart, useCart } from '@/lib/cart';
import { type Dish, photo } from '@/lib/menu';
import EnquiryForm from './EnquiryForm';
import { CloseIcon } from './Icons';

export default function CartDrawer({ dishes, events }: { dishes: Dish[]; events: string[] }) {
  const { items, open } = useCart();
  const panel = useRef<HTMLElement>(null);
  const picked = items.map(n => dishes.find(d => d.name === n)).filter((d): d is Dish => Boolean(d));

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';                 // stop the page scrolling behind
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') cart.close(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div className={`drawer${open ? ' open' : ''}`} aria-hidden={!open} inert={!open}>
      <div className="drawer-bg" onClick={cart.close} />
      <aside className="drawer-panel" role="dialog" aria-modal="true" aria-label="Your cart" tabIndex={-1} ref={panel}>
        <header>
          <h2>Your selection <span>({picked.length})</span></h2>
          <button className="icon-btn" onClick={cart.close} aria-label="Close cart"><CloseIcon /></button>
        </header>

        {picked.length === 0 ? (
          <p className="empty">Your cart is empty. Add dishes from the menu, or just send your event details and we&apos;ll suggest a menu.</p>
        ) : (
          <ul className="picked-list">
            {picked.map(d => (
              <li key={d.name}>
                <span className="mini"><Image src={photo(d.image)} alt="" fill sizes="48px" /></span>
                <b>{d.name}</b>
                <button className="icon-btn" onClick={() => cart.remove(d.name)} aria-label={`Remove ${d.name}`}><CloseIcon /></button>
              </li>
            ))}
          </ul>
        )}
        <a className="link add-more" href="#menu" onClick={cart.close}>+ Add more dishes</a>

        <EnquiryForm events={events} id="cart" />
      </aside>
    </div>
  );
}
