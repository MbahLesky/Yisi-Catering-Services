'use server';
// Server function: emails each enquiry to Yisi.
// PLACEHOLDER: email is switched off until RESEND_API_KEY is set in Vercel
// (Project → Settings → Environment Variables). Until then this returns
// { email: 'off' } and the enquiry still goes out through WhatsApp.
//
// Anyone on the internet can call a server function directly, so every field
// is checked here and nothing the visitor typed is trusted.
import { business, dishes } from '@/lib/menu';
import { type Order, prettyDate } from '@/lib/order';

const DISH_NAMES = new Set(dishes.map(d => d.name));
const EVENT_TYPES = new Set([...business.events, 'Other']);
const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = (s: string) => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

export type EmailResult = { email: 'sent' | 'off' | 'failed' | 'invalid' };

export async function sendOrderEmail(input: Order): Promise<EmailResult> {
  // 1. Check and clean the input
  const o: Order = {
    name: text(input?.name, 80),
    phone: text(input?.phone, 30),
    eventType: text(input?.eventType, 40),
    date: /^\d{4}-\d{2}-\d{2}$/.test(text(input?.date, 10)) ? text(input?.date, 10) : '',
    guests: /^\d{1,5}$/.test(text(input?.guests, 5)) ? text(input?.guests, 5) : '',
    note: text(input?.note, 1000),
    items: Array.isArray(input?.items) ? input.items.filter(i => DISH_NAMES.has(i)).slice(0, 40) : [],
  };
  if (!o.name || !/^[+\d\s()-]{6,30}$/.test(o.phone) || !EVENT_TYPES.has(o.eventType)) return { email: 'invalid' };

  // 2. Email is off until the API key is added
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { email: 'off' };

  // 3. Send through Resend's API (https://resend.com/docs/api-reference/emails/send-email)
  const rows: [string, string][] = [
    ['Name', o.name], ['Phone', o.phone], ['Event', o.eventType],
    ['Date', prettyDate(o.date)], ['Guests', o.guests || 'Not sure yet'],
  ];
  const html = `
    <h2>New enquiry from the website</h2>
    <table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join('')}</table>
    <h3>Dishes (${o.items.length})</h3>
    <ul>${o.items.map(i => `<li>${esc(i)}</li>`).join('') || '<li>Asked for suggestions</li>'}</ul>
    ${o.note ? `<h3>Note</h3><p>${esc(o.note)}</p>` : ''}`;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.ORDER_EMAIL_FROM ?? 'Yisi Website <onboarding@resend.dev>',
        to: [process.env.ORDER_EMAIL_TO ?? business.email],
        subject: `Enquiry: ${o.eventType}, ${prettyDate(o.date)} (${o.name})`,
        html,
      }),
    });
    return { email: res.ok ? 'sent' : 'failed' };
  } catch {
    return { email: 'failed' };
  }
}
