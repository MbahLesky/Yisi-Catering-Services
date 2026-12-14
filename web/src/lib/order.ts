// An enquiry: who is asking, about which event, and which dishes they picked.
// Shared by the browser (WhatsApp message) and the server (email).
export type Order = {
  name: string;
  phone: string;
  eventType: string;
  date: string;      // yyyy-mm-dd from the date picker, or ''
  guests: string;
  note: string;
  items: string[];
};

/** "2027-02-14" -> "Sunday 14 February 2027" */
export function prettyDate(iso: string) {
  if (!iso) return 'Not decided yet';
  const d = new Date(`${iso}T12:00:00`);
  return Number.isNaN(d.getTime()) ? iso
    : d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

/** The text that appears in the WhatsApp chat, ready to send. */
export function whatsappMessage(o: Order) {
  const lines = [
    'Hello Yisi Catering Services! 👋',
    "I'd like a quote for my event.",
    '',
    `*Name:* ${o.name}`,
    `*Phone:* ${o.phone}`,
    `*Event:* ${o.eventType}`,
    `*Date:* ${prettyDate(o.date)}`,
  ];
  if (o.guests) lines.push(`*Guests:* ${o.guests}`);
  lines.push('');
  if (o.items.length) {
    lines.push(`*Dishes I'd like (${o.items.length}):*`, ...o.items.map(i => `• ${i}`));
  } else {
    lines.push("*Dishes:* I'd like your suggestions.");
  }
  if (o.note) lines.push('', `*Note:* ${o.note}`);
  lines.push('', 'Thank you! 🙏');
  return lines.join('\n');
}
