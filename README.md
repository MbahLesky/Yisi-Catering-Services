# Yisi Catering Services

Brand identity, marketing designs and the animated website for **Yisi Catering Services**,
caterers of traditional and modern meals for weddings, corporate events, engagements and
house parties in Cameroon.

📞 6 77 48 46 94 · ✉️ yisicatering@gmail.com

## What's in here

| Folder | Contents |
|---|---|
| `brand/` | Brand guide (`brand-guide.html`, PDF in `brand/export/`), colour page, `tokens.css` (all colours and fonts), fonts, doodle patterns, logo files |
| `data/menu.json` | The menu: one source of truth used by the brand guide, printed menu and website |
| `assets/food/` | One photo per dish (**placeholders**: to be replaced with Yisi's own photos) |
| `assets/people/` | Team photos from Yisi events |
| `mockups/` | Brand mockups (stationery, uniform, packaging, events, van, social) |
| `menu/` | Printed A4 menu, built from `data/menu.json` |
| `social/` | Feed posts and carousel (`posts.html`, 1080×1080) and stories (`stories.html`, 1080×1920); exports in `social/export/` |
| `flyer/` | A5 flyer, front and back; PDF and PNG in `flyer/export/` |
| `assets/js/fill.js` | Fills the social posts and flyer from `data/menu.json` |
| `index.html`, `site/` | The website (plain HTML, CSS and JavaScript; no build step) |
| `tools/export.js` | Turns any of the HTML designs into PNG + PDF |

## Roadmap

1. ✅ Menu categories
2. ✅ Brand guide (colours, fonts, logo rules, pattern, photography, voice)
3. ✅ Mockups (stationery, uniform, packaging, event signage, van, social media), see `mockups/export/`
4. ✅ Printed menu (A4, front and back), see `menu/export/`
5. ✅ Social media posts, carousel, stories and A5 flyer, see `social/export/` and `flyer/export/`
6. ✅ Animated website (hero with rotating dishes, about, menu, events, contact), `index.html`

## The website

`index.html` is the home page. Styles are in `site/style.css`, behaviour in `site/main.js`.
The menu, hero dishes, phone and email all load from `data/menu.json`.

Preview it on your computer (the menu needs a web server, so double-clicking the file won't load it):

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

**Publish with GitHub Pages:** on GitHub, open *Settings → Pages*, set *Source* to
*Deploy from a branch*, then pick `main` and `/ (root)`. The site goes live at
https://mbahlesky.github.io/Yisi-Catering-Services/.

To change the dishes in the hero, edit the `FEATURED` list at the top of `site/main.js`.

## Viewing the brand guide

Open `brand/export/Yisi-Brand-Guide.pdf`, or the PNG pages in the same folder.

## Re-exporting a design

```bash
node tools/export.js social/posts.html social/export Yisi-Post 1080 1080
node tools/export.js social/stories.html social/export Yisi-Story 1080 1920
node tools/export.js flyer/flyer.html flyer/export Yisi-Flyer 559 794 A5
```

To feature another dish in the "Dish of the week" post or the "Today's special" story, change
`data-dish="..."` in the HTML to any dish name from `data/menu.json` and re-export.

## Note on photos

Most food photos are temporary placeholders gathered from the web. Replace them with
Yisi's own photos (same file names in `assets/food/`) before public launch.
