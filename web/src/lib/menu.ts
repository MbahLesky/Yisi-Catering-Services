// Typed access to the menu. The data comes from data/menu.json at the repo root
// (copied in by scripts/sync-brand.mjs), so it is read once at build time.
import data from '@/data/menu.json';

export type Style = 'traditional' | 'modern' | 'both';
export type Dish = { name: string; style: Style; image: string; note?: string; category: string };
export type Category = { id: string; name: string; items: Omit<Dish, 'category'>[] };

export const business = data.business;
export const categories = data.categories as Category[];
export const dishes: Dish[] = categories.flatMap(c => c.items.map(i => ({ ...i, category: c.id })));

export const TAG_LABEL: Record<Style, string> = { traditional: 'Traditional', modern: 'Modern', both: 'Loved by all' };
export const photo = (file: string) => `/food/${file}`;
/** "+237 6 77 48 46 94" -> "tel:+237677484694" */
export const telHref = `tel:${business.phone.replace(/\s/g, '')}`;
export const mailHref = `mailto:${business.email}`;

/** Dishes shown in the rotating hero, in order. */
export const FEATURED = [
  'Jollof Rice', 'Ndolé', 'Achu & Yellow Soup', 'Grilled Chicken',
  'Water Fufu & Eru', 'Ekwang', 'Puff Puff & Beans', 'Koki Beans',
].map(n => dishes.find(d => d.name === n)).filter((d): d is Dish => Boolean(d));
/** WhatsApp chat link, e.g. https://wa.me/237677484694 */
export const waHref = (text?: string) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
