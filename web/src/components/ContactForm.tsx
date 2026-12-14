'use client';
// Quote request. For now it opens the visitor's email app with the details filled in.
// Next step (optional): send it from the server with a Server Action and an email service.
import type { FormEvent } from 'react';

export default function ContactForm({ email, events }: { email: string; events: string[] }) {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const subject = `Event enquiry: ${f.type}${f.date ? ` on ${f.date}` : ''}`;
    const body = [
      `Name: ${f.name}`, `Phone: ${f.phone}`, `Event: ${f.type}`,
      `Date: ${f.date || 'not decided'}`, `Guests: ${f.guests || 'not sure yet'}`, '', f.message,
    ].join('\n');
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="form reveal" onSubmit={onSubmit}>
      <h3>Request a quote</h3>
      <div className="row">
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
      </div>
      <div className="row">
        <label>Event type<select name="type">{[...events, 'Other'].map(e => <option key={e}>{e}</option>)}</select></label>
        <label>Event date<input name="date" type="date" /></label>
      </div>
      <label>Number of guests<input name="guests" type="number" min={1} inputMode="numeric" /></label>
      <label>Anything else?<textarea name="message" rows={4} placeholder="Venue, dishes you'd like, timing…" /></label>
      <button className="btn" type="submit">Send enquiry</button>
      <p className="form-note">This opens your email app with the details filled in. You can also call us directly.</p>
    </form>
  );
}
