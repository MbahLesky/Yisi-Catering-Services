'use client';
// Top navigation: turns solid after scrolling, and folds into a ☰ button on phones.
import Image from 'next/image';
import { useEffect, useState } from 'react';
import CartButton from './CartButton';

const LINKS = [['#about', 'About'], ['#menu', 'Menu'], ['#events', 'Events'], ['#contact', 'Contact']];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);
  return (
    <header className={`nav${solid ? ' solid' : ''}${open ? ' open' : ''}`}>
      <a href="#top" className="nav-logo" aria-label="Yisi Catering Services, home" onClick={close}>
        <Image src="/brand/logo-on-dark.png" alt="Yisi Catering Services" width={140} height={120} priority />
      </a>
      <CartButton />
      <button className="nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(o => !o)}>
        <span /><span /><span />
      </button>
      <nav className="nav-links" id="nav-links">
        {LINKS.map(([href, label]) => <a key={href} href={href} onClick={close}>{label}</a>)}
        <a href="#contact" className="btn btn-sm" onClick={close}>Book now</a>
      </nav>
    </header>
  );
}
