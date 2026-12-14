// The home page. This file runs on the server at build time: it reads the menu
// and outputs finished HTML. Only the components marked 'use client' add
// JavaScript in the browser.
import Image from 'next/image';
import Nav from '@/components/Nav';
import HeroCarousel from '@/components/HeroCarousel';
import MenuSection from '@/components/MenuSection';
import EnquiryForm from '@/components/EnquiryForm';
import CartDrawer from '@/components/CartDrawer';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import Year from '@/components/Year';
import { ChatIcon, ClocheIcon, MailIcon, PhoneIcon, PinIcon, PotIcon, StarIcon } from '@/components/Icons';
import { FEATURED, business, categories, dishes, mailHref, photo, telHref, waHref } from '@/lib/menu';
import { SITE_URL } from '@/lib/site';

const VALUES = [
  { icon: <PotIcon />, title: 'Delicious meals', text: 'Cooked fresh for every event.' },
  { icon: <ClocheIcon />, title: 'Professional service', text: 'A uniformed team that serves your guests.' },
  { icon: <StarIcon />, title: 'Unforgettable events', text: 'Food your guests will talk about.' },
];
const EVENTS = [
  { title: 'Weddings', text: 'Traditional and modern menus for your reception.', img: 'team-1.jpg' },
  { title: 'Corporate Events', text: 'Lunches, launches and end-of-year parties.', img: 'team-4.jpg' },
  { title: 'Engagements', text: 'Food that honours both families.', img: 'team-2.jpg' },
  { title: 'House Parties', text: 'Birthdays, christenings and get-togethers.', img: 'team-3.jpg' },
];
const STEPS = [
  { title: 'Tell us about your event', text: 'Your date, venue and number of guests.' },
  { title: 'We build your menu', text: 'Choose your dishes and we send you a quote.' },
  { title: 'We cook & serve', text: 'Our team arrives, sets up and serves your guests.' },
];

// Structured data (JSON-LD): a machine-readable card about the business. Google
// uses it for rich results (name, phone, area, menu) and AI search reads it too.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FoodEstablishment',
  '@id': `${SITE_URL}/#business`,
  name: business.name,
  slogan: business.tagline,
  description: 'Traditional Cameroonian and modern meals, cooked and served for weddings, corporate events, engagements and house parties.',
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo-on-dark.png`,
  image: [`${SITE_URL}/opengraph-image.jpg`, `${SITE_URL}${photo('jollof-rice.jpg')}`],
  telephone: business.phone.replace(/\s/g, ''),
  email: business.email,
  address: { '@type': 'PostalAddress', addressCountry: 'CM' },
  areaServed: { '@type': 'Country', name: business.country },
  servesCuisine: ['Cameroonian', 'African'],
  acceptsReservations: true,
  contactPoint: { '@type': 'ContactPoint', telephone: business.phone.replace(/\s/g, ''), contactType: 'orders' },
  sameAs: [`https://wa.me/${business.whatsapp}`],
  hasMenu: {
    '@type': 'Menu',
    name: 'Yisi Catering Menu',
    url: `${SITE_URL}/#menu`,
    hasMenuSection: categories.map(c => ({
      '@type': 'MenuSection',
      name: c.name,
      hasMenuItem: c.items.map(i => ({ '@type': 'MenuItem', name: i.name, ...(i.note ? { description: i.note } : {}) })),
    })),
  },
};

export default function Home() {
  const strip = [...business.events, ...dishes.filter((_, i) => i % 3 === 0).map(d => d.name)];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Nav />
      <Reveal />
      <main id="top">
        {/* ============ HERO ============ */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="script">{business.tagline}</p>
              <h1>Traditional &amp; modern meals <span>for every event</span></h1>
              <p className="lead">
                From Ndolé and Achu to Jollof Rice and grilled chicken, we cook fresh and serve your guests at
                weddings, corporate events, engagements and house parties.
              </p>
              <div className="hero-cta">
                <a href="#contact" className="btn">Book your event</a>
                <a href="#menu" className="btn btn-ghost">See the menu</a>
              </div>
              <a className="hero-phone" href={telHref}><span>Call us</span> <b>{business.phoneDisplay}</b></a>
            </div>
            <HeroCarousel dishes={FEATURED} />
          </div>
        </section>

        {/* ============ STRIP (shown twice so the loop is seamless) ============ */}
        <div className="strip" aria-hidden="true">
          <div className="strip-track">{[...strip, ...strip].map((w, i) => <span key={i}>{w}</span>)}</div>
        </div>

        {/* ============ ABOUT ============ */}
        <section className="about" id="about">
          <div className="wrap about-grid">
            <div className="about-photos reveal">
              <div className="ph p1"><Image src="/people/team-1.jpg" alt="A Yisi chef at a wedding reception" fill sizes="(max-width: 960px) 80vw, 420px" /></div>
              <div className="ph p2"><Image src="/people/team-3.jpg" alt="The Yisi team serving at a buffet" fill sizes="(max-width: 960px) 60vw, 360px" /></div>
            </div>
            <div className="about-text">
              <p className="kicker reveal">About us</p>
              <h2 className="reveal">Cameroonian flavour, served with care</h2>
              <p className="reveal">
                {business.name} prepares traditional Cameroonian dishes and modern favourites for events of every
                size. Our team cooks, serves and sets up, so you can enjoy the day with your guests.
              </p>
              <div className="values">
                {VALUES.map(v => (
                  <div className="value reveal" key={v.title}><i>{v.icon}</i><b>{v.title}</b><span>{v.text}</span></div>
                ))}
              </div>
              <div className="stats reveal">
                <div><b data-to={dishes.length}>{dishes.length}</b><span>dishes</span></div>
                <div><b data-to={categories.length}>{categories.length}</b><span>menu categories</span></div>
                <div><b data-to={business.events.length}>{business.events.length}</b><span>event types</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ MENU ============ */}
        <section className="menu" id="menu">
          <div className="wrap">
            <p className="kicker reveal">Our menu</p>
            <h2 className="reveal">Pick your favourites</h2>
            <p className="sub reveal">Tap <b>Add to cart</b> on the dishes you&apos;d like, then send your selection to us on WhatsApp. We build the menu around your event and send you a quote.</p>
            <MenuSection categories={categories} dishes={dishes} />
            <div className="legend">
              <span className="tag traditional">Traditional</span><span className="tag modern">Modern</span><span className="tag both">Loved by all</span>
            </div>
          </div>
        </section>

        {/* ============ EVENTS ============ */}
        <section className="events" id="events">
          <div className="wrap">
            <p className="kicker reveal">Events we cater</p>
            <h2 className="reveal">Your day, our kitchen</h2>
            <div className="event-cards">
              {EVENTS.map(e => (
                <article className="event reveal" key={e.title}>
                  <div className="ph"><Image src={`/people/${e.img}`} alt="" fill sizes="(max-width: 480px) 90vw, (max-width: 960px) 45vw, 280px" /></div>
                  <h3>{e.title}</h3><p>{e.text}</p>
                </article>
              ))}
            </div>
            <h3 className="how-title reveal">How booking works</h3>
            <ol className="steps">
              {STEPS.map((s, i) => (
                <li className="reveal" key={s.title}><b>{i + 1}</b><h4>{s.title}</h4><p>{s.text}</p></li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ CONTACT ============ */}
        <section className="contact" id="contact">
          <div className="wrap contact-grid">
            <div className="contact-info">
              <p className="kicker reveal">Contact</p>
              <h2 className="reveal">Planning an event? <span>Let&apos;s feed your guests.</span></h2>
              <a className="c-line reveal" href={telHref}><i><PhoneIcon /></i><span><small>Call us</small><b>{business.phoneDisplay}</b></span></a>
              <a className="c-line reveal" href={waHref()} target="_blank" rel="noopener noreferrer"><i className="wa"><ChatIcon /></i><span><small>WhatsApp</small><b>Chat with us</b></span></a>
              <a className="c-line reveal" href={mailHref}><i><MailIcon /></i><span><small>Email</small><b>{business.email}</b></span></a>
              <div className="c-line reveal"><i><PinIcon /></i><span><small>Based in</small><b>{business.country}</b></span></div>
            </div>
            <div className="reveal"><EnquiryForm events={business.events} id="contact" /></div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-grid">
          <Image src="/brand/logo-on-dark.png" alt={business.name} width={105} height={90} />
          <p className="script">{business.promise}</p>
          <p className="small">
            © <Year /> {business.name} · <a href={telHref}>{business.phoneDisplay}</a> · <a href={mailHref}>{business.email}</a>
          </p>
        </div>
      </footer>
      <WhatsAppButton />
      <CartDrawer dishes={dishes} events={business.events} />
    </>
  );
}
