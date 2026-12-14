// Shared filler for print and social designs.
// It reads data/menu.json and fills the marked elements, so a change to the
// menu or the contact details shows up in every design on the next export.
//   data-f="phoneDisplay"     -> text from business (arrays are joined)
//   data-chips="events"       -> one <span class="chip"> per item in a business array
//   data-dish="Ndolé"         -> a box; children with data-d="img|name|note|tag|cat" are filled from that dish
//   data-grid="rice,proteins" -> photo grid of those categories
//   data-list="rice,proteins" -> text list: category name + its dishes
//   data-count="dishes|categories"
// Load it with: <script src="../assets/js/fill.js" data-root=".."></script>
(function () {
  const root = document.currentScript.dataset.root || '..';
  const tagText = { traditional: 'Traditional', modern: 'Modern', both: 'Loved by all' };
  const img = file => `url(${root}/assets/food/${file})`;

  fetch(root + '/data/menu.json').then(r => r.json()).then(({ business, categories }) => {
    const all = categories.flatMap(c => c.items.map(i => ({ ...i, cat: c.name })));
    const cats = ids => ids.split(',').map(id => categories.find(c => c.id === id.trim()));

    document.querySelectorAll('[data-f]').forEach(el => {
      const v = business[el.dataset.f];
      el.textContent = Array.isArray(v) ? v.join(el.dataset.sep || '  ·  ') : v;
    });
    document.querySelectorAll('[data-chips]').forEach(el => {
      el.innerHTML = business[el.dataset.chips].map(v => `<span class="chip">${v}</span>`).join('');
    });
    document.querySelectorAll('[data-dish]').forEach(box => {
      const d = all.find(i => i.name === box.dataset.dish);
      if (!d) throw new Error('Dish not in menu.json: ' + box.dataset.dish);
      box.querySelectorAll('[data-d]').forEach(el => {
        const k = el.dataset.d;
        if (k === 'img') el.style.backgroundImage = img(d.image);
        else if (k === 'tag') { el.textContent = tagText[d.style]; el.classList.add(d.style); }
        else el.textContent = d[k] || '';
      });
    });
    document.querySelectorAll('[data-grid]').forEach(box => {
      box.innerHTML = cats(box.dataset.grid).map(c => `
        <div class="g-cat"><h3>${c.name}</h3><div class="g-items">${c.items.map(i => `
          <div class="g-item"><div class="g-ph" style="background-image:${img(i.image)}"></div><b>${i.name}</b></div>`).join('')}
        </div></div>`).join('');
    });
    document.querySelectorAll('[data-list]').forEach(box => {
      box.innerHTML = cats(box.dataset.list).map(c =>
        `<div class="l-cat"><h4>${c.name}</h4><p>${c.items.map(i => i.name).join(' · ')}</p></div>`).join('');
    });
    document.querySelectorAll('[data-count]').forEach(el => {
      el.textContent = el.dataset.count === 'dishes' ? all.length : categories.length;
    });
    document.body.dataset.ready = '1';
  });
})();
