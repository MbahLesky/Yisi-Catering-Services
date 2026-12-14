'use client';
// The enquiry form, used in the cart panel and in the Contact section.
// On "Send" it opens WhatsApp with a ready-made message (the visitor taps Send
// in WhatsApp), and asks the server to email the same enquiry (off for now).
import { useState, type FormEvent } from 'react';
import { sendOrderEmail } from '@/app/actions';
import { cart, useCart } from '@/lib/cart';
import { waHref } from '@/lib/menu';
import { type Order, whatsappMessage } from '@/lib/order';
import { ChatIcon } from './Icons';

export default function EnquiryForm({ events, id }: { events: string[]; id: string }) {
  const { items } = useCart();
  const [sentTo, setSentTo] = useState<string | null>(null);   // WhatsApp link after sending

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? '').trim();
    const order: Order = {
      name: get('name'), phone: get('phone'), eventType: get('eventType'),
      date: get('date'), guests: get('guests'), note: get('note'), items,
    };
    const link = waHref(whatsappMessage(order));
    // Open WhatsApp straight away (browsers block pop-ups opened after a delay)
    // (no 'noopener' flag: with it, window.open always returns null)
    const tab = window.open(link, '_blank');
    if (tab) tab.opener = null;           // the WhatsApp tab can't control our page
    else window.location.href = link;     // pop-up blocked: go to WhatsApp in this tab
    setSentTo(link);
    // Email in the background; it is switched off until the API key is added
    sendOrderEmail(order).catch(() => {});
  }

  if (sentTo) {
    return (
      <div className="sent" role="status">
        <h3>Almost done! 🎉</h3>
        <p>WhatsApp has opened with your message. <b>Tap Send in WhatsApp</b> so we receive it. We&apos;ll reply with your quote.</p>
        <a className="btn btn-wa" href={sentTo} target="_blank" rel="noopener noreferrer"><ChatIcon /> Open WhatsApp again</a>
        <button className="link" onClick={() => { cart.clear(); cart.close(); setSentTo(null); }}>Done, clear my selection</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h3>Your event details</h3>
      <div className="row">
        <label>Your name<input name="name" required autoComplete="name" maxLength={80} /></label>
        <label>Phone<input name="phone" type="tel" required autoComplete="tel" pattern="[0-9 +]{6,30}" title="Phone number, e.g. 6 77 48 46 94" /></label>
      </div>
      <div className="row">
        <label>Event type<select name="eventType">{[...events, 'Other'].map(e => <option key={e}>{e}</option>)}</select></label>
        <label>Event date<input name="date" type="date" /></label>
      </div>
      <label>Number of guests <small>(optional)</small><input name="guests" type="number" min={1} max={99999} inputMode="numeric" /></label>
      <label>Anything else? <small>(optional)</small><textarea name="note" rows={3} maxLength={1000} placeholder="Venue, timing, dietary needs…" /></label>
      <p className="picked" id={`${id}-picked`}>
        {items.length ? <>✓ {items.length} dish{items.length > 1 ? 'es' : ''} selected</> : 'No dishes selected: we can suggest a menu for you.'}
      </p>
      <button className="btn btn-wa" type="submit" aria-describedby={`${id}-picked`}><ChatIcon /> Send on WhatsApp</button>
      <p className="form-note">Opens WhatsApp with your request ready to send. No payment needed.</p>
    </form>
  );
}
