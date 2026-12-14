// Yisi Catering Services website.
// The menu, contact details and hero dishes all come from data/menu.json:
// change a dish or a phone number there and the website updates.

const FEATURED = [            // dishes shown in the rotating hero, in order
  'Jollof Rice', 'Ndolé', 'Achu & Yellow Soup', 'Grilled Chicken',
  'Water Fufu & Eru', 'Ekwang', 'Puff Puff & Beans', 'Koki Beans',
];
const ROTATE_MS = 3800;       // how long each hero dish stays on screen
const TAGS = { traditional: 'Traditional', modern: 'Modern', both: 'Loved by all' };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const photo = file => `url('assets/food/${file}')`;  // single quotes: it goes inside style="..."

/* ---------- Nav: solid on scroll, toggle on phones ---------- */
const nav = $('#nav');
const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const toggle = $('.nav-toggle');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
$$('.nav-links a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', false); }));
$('#year').textContent = new Date().getFullYear();

/* ---------- Reveal sections as they scroll into view ---------- */
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  if (e.target.matches('.stats')) countUp(e.target);
  io.unobserve(e.target);
}), { threshold: 0.15 });
const watch = () => $$('.reveal:not(.in)').forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; io.observe(el); });

/* ---------- Load the menu ---------- */
fetch('data/menu.json')
  .then(r => r.json())
  .then(({ business, categories }) => {
    const dishes = categories.flatMap(c => c.items.map(i => ({ ...i, cat: c.id })));
    fillBusiness(business, dishes.length, categories.length);
    buildHero(FEATURED.map(n => dishes.find(d => d.name === n)).filter(Boolean));
    buildStrip(business, dishes);
    buildMenu(categories, dishes);
    buildForm(business);
    watch();
    document.body.dataset.ready = '1';
  })
  .catch(err => {
    console.error('Could not load data/menu.json. Open the site through a web server, not by double-clicking the file.', err);
    watch();
  });

function fillBusiness(b, nDishes, nCats) {
  $$('[data-f]').forEach(el => { el.textContent = b[el.dataset.f]; });
  $$('[data-tel]').forEach(a => { a.href = 'tel:' + b.phone.replace(/\s/g, ''); });
  $$('[data-mail]').forEach(a => { a.href = 'mailto:' + b.email; });
  const counts = { dishes: nDishes, categories: nCats, events: b.events.length };
  $$('[data-count]').forEach(el => { el.dataset.to = counts[el.dataset.count]; if (calm) el.textContent = el.dataset.to; });
}

function countUp(box) {
  $$('[data-to]', box).forEach(el => {
    const to = +el.dataset.to, start = performance.now();
    const step = t => { const p = Math.min((t - start) / 1200, 1); el.textContent = Math.round(to * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* ---------- Hero: a plate that turns to the next dish every few seconds ---------- */
function buildHero(list) {
  const plate = $('#plate'), thumbs = $('#thumbs'), name = $('#dish-name'), tag = $('#dish-tag'), cap = $('.caption');
  plate.innerHTML = list.map(d => `<div class="dish" style="background-image:${photo(d.image)}" role="img" aria-label="${d.name}"></div>`).join('');
  // Thumbnails sit on a circle around the plate
  thumbs.innerHTML = list.map((d, i) => {
    const a = ((i + 0.5) / list.length) * 2 * Math.PI - Math.PI / 2, r = 50;  // half-step offset keeps the bottom clear for the caption
    return `<button class="thumb" role="tab" aria-label="Show ${d.name}" style="left:${50 + r * Math.cos(a)}%;top:${50 + r * Math.sin(a)}%;background-image:${photo(d.image)}"></button>`;
  }).join('');
  const slides = $$('.dish', plate), dots = $$('.thumb', thumbs);
  let now = -1, timer;

  function show(i) {
    if (i === now) return;
    slides[now]?.classList.replace('on', 'out');
    const old = slides[now]; setTimeout(() => old?.classList.remove('out'), 1000);
    slides[i].classList.add('on');
    dots.forEach((d, k) => { d.classList.toggle('on', k === i); d.setAttribute('aria-selected', k === i); });
    name.textContent = list[i].name;
    tag.textContent = TAGS[list[i].style]; tag.className = 'tag ' + list[i].style;
    cap.classList.remove('swap'); void cap.offsetWidth; cap.classList.add('swap');
    now = i;
  }
  const play = () => { if (!calm) timer = setInterval(() => show((now + 1) % list.length), ROTATE_MS); };
  const stop = () => clearInterval(timer);
  dots.forEach((d, i) => d.addEventListener('click', () => { stop(); show(i); play(); }));
  const stage = $('.hero-stage');
  stage.addEventListener('mouseenter', stop); stage.addEventListener('mouseleave', () => { stop(); play(); });
  document.addEventListener('visibilitychange', () => { stop(); if (!document.hidden) play(); });
  show(0); play();
}

/* ---------- Orange strip of events and dishes ---------- */
function buildStrip(b, dishes) {
  const words = [...b.events, ...dishes.filter((_, i) => i % 3 === 0).map(d => d.name)];
  const html = words.map(w => `<span>${w}</span>`).join('');
  $('#strip').innerHTML = html + html;   // twice, so the loop is seamless
}

/* ---------- Menu with category tabs ---------- */
function buildMenu(categories, dishes) {
  const tabs = $('#tabs'), grid = $('#dishes');
  const all = [{ id: 'all', name: 'All dishes' }, ...categories];
  tabs.innerHTML = all.map((c, i) => `<button role="tab" aria-selected="${i === 0}" data-id="${c.id}">${c.name}</button>`).join('');
  const render = id => {
    const list = id === 'all' ? dishes : dishes.filter(d => d.cat === id);
    grid.innerHTML = list.map((d, i) => `
      <article class="card" style="animation-delay:${Math.min(i, 12) * 40}ms">
        <div class="ph" style="background-image:${photo(d.image)}" role="img" aria-label="${d.name}"></div>
        <h3>${d.name}</h3>${d.note ? `<p>${d.note}</p>` : ''}
        <span class="tag ${d.style}">${TAGS[d.style]}</span>
      </article>`).join('');
  };
  tabs.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', tabs).forEach(x => x.setAttribute('aria-selected', x === b));
    render(b.dataset.id);
  });
  render('all');
}

/* ---------- Enquiry form: opens the visitor's email app, filled in ---------- */
function buildForm(b) {
  $('#event-type').innerHTML = [...b.events, 'Other'].map(e => `<option>${e}</option>`).join('');
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const subject = `Event enquiry: ${f.type}${f.date ? ' on ' + f.date : ''}`;
    const body = [
      `Name: ${f.name}`, `Phone: ${f.phone}`, `Event: ${f.type}`,
      `Date: ${f.date || 'not decided'}`, `Guests: ${f.guests || 'not sure yet'}`, '', f.message,
    ].join('\n');
    location.href = `mailto:${b.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
