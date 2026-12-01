# Eshan — AI Films & Travel Videos

**Live site → [eshangoyal.com](https://eshangoyal.com)**

![Preview of the site](https://eshangoyal.com/img/share.jpg)

A cinematic, pirate-adventure portfolio for AI animated films and travel videos. A Wanted poster drops in, films play full-screen with the prompt behind them, a little ship sails down the page, and a hand-drawn sea chart takes you anywhere on the site.

Designed and built by **Eshan Goyal**.

---

## ⭐ Follow & support

If you like this project, the best way to support it is to follow along:

| Where | What you'll find |
|---|---|
| [Instagram · @eshan.creates](https://www.instagram.com/eshan.creates/) | AI filmmaking |
| [Instagram · @eshangoyal](https://www.instagram.com/eshangoyal) | Cinematic travel videos |
| [YouTube · @EshanGoyalYT](https://www.youtube.com/@EshanGoyalYT) | Travel videos |

A ⭐ star on this repository helps too.

---

## 🙏 Using this project? Please give credit

The **code** is free to use under the MIT License, which requires you to keep the copyright notice. On top of that, I'd really appreciate a visible credit:

- a link in your site's footer, e.g. `Design by Eshan Goyal` → `https://eshangoyal.com`, **and/or**
- a line in your README: `Based on the portfolio by [Eshan Goyal](https://github.com/eshangoyal/portfolio)`.

**My films, reels, photos, avatar, poster art and writing are _not_ part of that license.** They are © Eshan Goyal, all rights reserved. Please replace them with your own content. Details are in [LICENSE](LICENSE).

---

## ✨ Features

- **Prompt-to-film intro:** a prompt types itself out, then dissolves into the hero film
- **Wanted-poster hero** that drops in and swings on its nail
- **Full-screen films** with a manga-panel wipe, letter-by-letter titles and an "about this film" card
- **Ship progress route** that sails beside the films as you scroll
- **Sea Chart map:** a parchment map of the whole site; the ship sails to the island you pick
- **Reels grid** (4 × 2, 2 per row on phones); only on-screen videos play
- **Video player** with sound for every film and reel
- **Contact form** via [Web3Forms](https://web3forms.com) with a spam trap
- **Smooth scrolling**, custom cursor, magnetic buttons, film grain
- **Fast and private:** no tracking, no outside scripts or fonts; everything is served from the site itself
- **Secure by default:** strict Content-Security-Policy and security headers (`_headers`)
- Works on phones, respects "reduce motion"

## 🧰 Built with

Plain HTML, CSS and JavaScript (no build step), plus:

- [GSAP](https://gsap.com) + ScrollTrigger for animation
- [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling
- Fonts: [Anton](https://fonts.google.com/specimen/Anton), [Inter](https://fonts.google.com/specimen/Inter), [Rye](https://fonts.google.com/specimen/Rye)
- Hosted on [Cloudflare Pages](https://pages.cloudflare.com)

## 📁 Structure

```
index.html      page layout
style.css       all styles
main.js         animations + interactions
films.js        ← ALL CONTENT: name, bio, accounts, films, reels
_headers        security + caching headers (Cloudflare Pages)
vendor/         GSAP, ScrollTrigger, Lenis (self-hosted)
fonts/          self-hosted fonts
deploy.sh       one-command deploy to Cloudflare Pages
```

> **Media is not included.** The films, reels, posters and photos (`videos/`, `reels/`, `posters/`, `img/`) are not published in this repository. Add your own files in those folders; see **Make it yours** below.

## ✏️ Make it yours

Almost everything is in **`films.js`**:

1. `SITE`: your name, tagline, photo, bio, tags, social accounts, contact email (`emailParts`) and your own Web3Forms key.
2. `FILMS`: each film's title, tag, short loop (`video`), full version (`full`), poster and description.
3. `REELS`: each reel's title, place, loop, full version and poster.

Then create the media folders and add your own files with the names you used in `films.js`:

```
img/       me-poster.jpg (Wanted-poster face), me.jpg (About photo), share.jpg (1200×630 link preview)
videos/    hero video + each film's loop and full version
posters/   one still frame per film
reels/     each reel's loop, full version and still frame
```

Recommended media sizes: film loops 1280×720, 7–9 s, muted · reels 540×960 · full versions 1080p H.264. Keep every file under 25 MB (Cloudflare Pages limit).

## 💻 Run locally

```bash
python3 -m http.server 4321
```

Then open <http://localhost:4321>.

## 🚀 Deploy

```bash
./deploy.sh
```

This uploads only the website files to Cloudflare Pages with [Wrangler](https://developers.cloudflare.com/workers/wrangler/) (you'll be asked to log in the first time). Change `--project-name` in `deploy.sh` to your own project.

## 📜 License

- **Code:** [MIT](LICENSE), © Eshan Goyal
- **Content** (films, reels, photos, avatar, artwork, text): © Eshan Goyal, all rights reserved
- Third-party: GSAP (GreenSock standard license), Lenis (MIT), fonts (SIL Open Font License)

## 📬 Contact

For collabs, commissions or questions, use the contact form on **[eshangoyal.com](https://eshangoyal.com/#contact)**.
