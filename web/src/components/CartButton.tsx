'use client';
// Cart icon in the navigation, with the number of dishes picked.
import { cart, useCart } from '@/lib/cart';
import { BasketIcon } from './Icons';

export default function CartButton() {
  const { items } = useCart();
  return (
    <button className="cart-btn" onClick={cart.open} aria-label={`Open cart, ${items.length} dishes selected`}>
      <BasketIcon />
      {items.length > 0 && <span className="badge" key={items.length}>{items.length}</span>}
    </button>
  );
}
