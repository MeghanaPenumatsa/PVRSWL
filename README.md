# Spinning Mill Website — Local Starter

This is an **original, lightweight, locally runnable implementation inspired by the layout and content structure** of the Fablio Home 3 demo. It is **not** the Fablio template, an exact replica, or a copy of the original theme's HTML/CSS/JS and photographs. Its code and vector illustrations were created from scratch.

## How to open

1. Unzip this folder.
2. Double-click `index.html` to open the site in your browser. All pages, CSS, JavaScript and illustrations are local: no internet connection is required.
3. For the closest hosted behavior or to test local links, you may run `python3 -m http.server 8000` inside the folder and visit `http://localhost:8000`.

## Files

- `index.html` — landing page, hero carousel, company intro, services, process, commitment cards and product previews
- `about.html` — company story
- `products.html` — example yarn categories
- `process.html` — spinning process
- `infrastructure.html` — plant and quality sections
- `contact.html` — contact details and email-draft form
- `assets/css/style.css` — all styling and mobile responsiveness
- `assets/js/main.js` — carousel, mobile nav, reveal effects, and demo form
- `assets/images/*.svg` — local original illustrations used as **photograph placeholders**
- `docs/README.html` — brief browser-readable guide

## Update before production use

1. Replace **MILLNAME** with the actual company name in all HTML files.
2. Change contact details, address, and phone numbers. The `.example` email addresses are intentionally nonfunctional.
3. In `assets/js/main.js`, change `hello@yourmill.example` to the real inquiry email. The contact form uses a mailto link and requires the visitor to have an email application. For a real submission workflow, connect a form backend (e.g., Formspree, Netlify Forms, or a custom endpoint).
4. Replace each image under `assets/images/` with a licensed original photograph of the mill, cotton, yarn cones, equipment, and staff. If using different image formats, update the matching HTML/CSS references.
5. Replace example product offerings with the real mill products, specifications, and standards. Avoid unverified claims.
6. Replace the logo and brand colors in `assets/images/brand-mark.svg` and `assets/css/style.css`.
7. Add your privacy notice if you collect personal data via a web form or analytics.

## Original Fablio theme

The actual Fablio HTML template is sold by ThemeTechMount and is not redistributable from its public demo. It can be purchased at:
https://themeforest.net/item/fablio-textile-industry-html5-template/31971866

The official listing states demo images are not part of the purchased ZIP. If you purchase the theme and upload its files, they can be customized for your licensed use. Do not substitute this starter for a claim of an authorized 100% copy.

## Hosting

The project is plain HTML/CSS/JS. It can be hosted on GitHub Pages, Netlify, Cloudflare Pages, or any static server. No npm install or build steps required.
