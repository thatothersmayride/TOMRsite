# TOMR website: how to work on it

The whole website is the **`site`** folder. That is the only folder that gets uploaded to Cloudflare Pages.

| Folder | What it is |
|---|---|
| `site/` | The website: one `.html` file per page, plus `css`, `js`, `img`, `fonts`, `video` |
| `images/` | Full-size original photos, sorted by page. Never uploaded. |
| `tools/` | Helper scripts (see below) |

## See the site on your computer
```
python tools/preview.py
```
Then open http://localhost:8000. Press Ctrl+C in the terminal to stop it.

## Change text
Open the page's file in `site/` (for example `site/about.html`) and edit the words between the tags. Each page is plain HTML:
- `index.html` → `/` (home)
- `about.html`, `photos.html`, `testimonials.html`, `sponsors.html`, `contact.html`, `donate.html`
- `photos/project-one-f5w4d-4j8ds.html` → "Photos From the Field"
- `photos/new-portfolio-item.html` → "Military Photos". These odd names are the old Squarespace addresses, kept so Google and ad links keep working.

The header (menu) and footer are copied into every page. If you change the menu or footer, change it in all 10 files. A find-and-replace across the `site` folder in VS Code does this.

## Add or change a photo
1. Put the original in the right `images/<page>/` folder.
2. Run `python tools/build_images.py`. It makes the small, fast `.webp` copies in `site/img/`.
3. In the page's HTML, point an `<img>` at `/img/<page>/<name>.webp`.
   For the galleries, copy one of the `<a href=...><img ...></a>` lines and change the names. Use `<name>.webp` for the link and `<name>-thumb.webp` for the image.

## Tracking (keep these)
- Google Analytics `G-DYDE4YS0VY` and Google Ads `AW-18342433990` are in the `<head>` of every page.
- The Ads "Purchase" conversion fires when someone clicks any Zeffy donate link (`site/js/main.js`).
- Cloudflare Web Analytics is turned on in the Cloudflare dashboard. No code is needed.

## Cloudflare files
- `site/_redirects`: old URLs that should forward (`/cart` → home).
- `site/_headers`: caching rules for photos and fonts.
- `site/sitemap.xml` and `site/robots.txt`: for Google. If you add a page, add it to the sitemap.

## Newsletter signup
The Contact page form posts to `functions/api/subscribe.js`, a Cloudflare Pages Function. It emails each new signup to the TOMR Gmail through Resend's free tier. One-time setup steps are at the top of that file. The function only runs on Cloudflare, so on the local preview the Sign Up button shows "Page not found". That's expected.
The `functions` folder sits next to `site`, not inside it. Cloudflare picks it up when the site deploys from GitHub (or with `wrangler pages deploy site`). Drag-and-drop upload does **not** include Functions.

## Statistics on the site
The veteran suicide figures on Home and About come from the VA's *2026 National Veteran Suicide Prevention Annual Report* (data through 2024), linked under each paragraph. The VA publishes a new report each fall. Update the numbers and the link when it comes out.
