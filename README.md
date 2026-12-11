# ARMS Media Solutions website

The website of ARMS Media Solutions, a film and video production house in Sheikh Zayed, Giza.

- **Live preview:** https://wai-solutions.github.io/arms-media/
- **Admin panel:** https://wai-solutions.github.io/arms-media/admin/
- **Download the code (zip):** https://github.com/wai-solutions/arms-media/archive/refs/heads/main.zip
- **Clone it:** `git clone https://github.com/wai-solutions/arms-media.git`

## What it is

A plain static website: HTML, CSS and JavaScript files, with no build step, no framework, no database and no server code. Every page is a folder with an `index.html`, for example `about/index.html` for `/about/`. All links are relative, so the site works at a domain root (`https://www.armsegy.com/`) or inside a sub-folder (`/arms-media/`).

| Folder or file | What it holds |
|---|---|
| `index.html` | Homepage |
| `work/`, `industries/`, `services/`, `about/`, `contact/`, `guides/`, `faq/`, `privacy/` | Main pages |
| `*-video-production*/`, `tv-*/`, `music-*/`, `event-*/`, `motion-*/`, `film-*/`, `social-*/`, `ai-*/` | Service pages |
| `work/<project>/` | One page per project |
| `assets/style.css`, `assets/app.js` | Base styles and behaviour (menu, film player, WhatsApp bar) |
| `assets/fx.css`, `assets/fx.js` | Motion layer: splash screen, smooth scroll, pinned and parallax sections, hero film grid |
| `assets/vendor/` | GSAP 3.15.1, ScrollTrigger and Lenis, self-hosted |
| `assets/f/` | Fonts (Montserrat for text, Hanken Grotesk for titles) |
| `assets/film/` | The project films (MP4), about 340 MB |
| `assets/cv/`, `assets/cl/`, `assets/t/`, `assets/og/` | Project covers, client logos, thumbnails, share images |
| `admin/` | Admin panel (see below) |
| `404.html` | Not-found page |

## Run it on your computer

Any static file server works, for example:

```
cd arms-media
python3 -m http.server 8000
```

Then open http://localhost:8000/. Opening the files directly with `file://` will not play the films, so use a server.

## Deploy

Upload the whole folder as it is to any static host. Nothing has to be built or installed.

- **GitHub Pages (current preview):** Settings → Pages → Deploy from a branch → `main` / root. Each push to `main` publishes in about 2 minutes.
- **Netlify, Vercel or Cloudflare Pages:** connect this repository, leave the build command empty and set the publish directory to `/` (the repository root).
- **cPanel or any shared hosting:** upload the contents of the repository into `public_html` (or the domain's web root) with File Manager or FTP. Do not upload the `.git` folder.

### Before going live on the real domain (armsegy.com)

This copy is a **review build** and is deliberately hidden from search engines. When it moves to the real domain:

1. **Allow indexing.** In every HTML file, remove `<meta name="robots" content="noindex,nofollow,noarchive">`. Replace `robots.txt` with:
   ```
   User-agent: *
   Allow: /
   Sitemap: https://www.armsegy.com/sitemap.xml
   ```
   and add a `sitemap.xml` listing the pages.
2. **Domain.** Canonical links and structured data already point to `https://www.armsegy.com/`. If the final domain is different, search and replace `https://www.armsegy.com/` across the HTML files.
3. **Share images.** `og:image` tags point to `https://wai-solutions.github.io/arms-media/...`. Replace `https://wai-solutions.github.io/arms-media/` with the final domain.
4. **HTTPS** must be on (the films and fonts load over HTTPS).
5. **Hide the admin panel from search.** `admin/` already has `noindex`. If the site leaves GitHub, the admin panel still saves to this GitHub repository, so it only updates the live site if the host deploys from this repository (Netlify, Vercel, Cloudflare Pages or GitHub Pages). On cPanel hosting, either remove the `admin/` folder or set up a deploy from GitHub.

### Caching

CSS and JS files are loaded with a version number, for example `fx.css?v=39`. After changing a CSS or JS file, raise its number in all HTML files so visitors get the new version:

```
grep -rl "fx.css?v=39" --include=*.html . | xargs sed -i 's/fx\.css?v=39/fx.css?v=40/g'
```

## Contact details used on the site

- WhatsApp and phone: +20 120 777 66 19 (all WhatsApp buttons open a chat with this number)
- Studio: Sheikh Zayed, Giza

## Admin panel

Open https://wai-solutions.github.io/arms-media/admin/ (or `/admin/` on the final domain if it deploys from this repository).

- **Sign in** with a GitHub fine-grained access token that has **Contents: Read and write** on `wai-solutions/arms-media`. Step-by-step instructions are on the sign-in screen.
- **Pages:** choose a page, click any text to change it, click any picture to replace it, then press **Save and publish**.
- **Pictures:** replace project covers, client logos and DRP9 pictures. A new picture keeps the old file name, so every page that uses it updates.
- Every save is a normal commit on `main` named `Admin: …`, so any change can be seen and undone in the repository history.
- The token is kept only in the browser that signed in and is sent only to `api.github.com`.
