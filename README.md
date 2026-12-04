# Spinning Mill Website — Local Starter

This is an **original, lightweight, locally runnable implementation inspired by the layout and content structure** of the Fablio Home 3 demo. It is **not** the Fablio template, an exact replica, or a copy of the original theme's HTML/CSS/JS and photographs. Its code and vector illustrations were created from scratch.

## How to open

1. Open `routes/home.html` directly in a browser to preview the homepage, or open any other HTML page in `routes/`.
2. Local navigation automatically uses the matching `.html` files in `routes/`, so it works with `file://` or a basic static server without requiring Jekyll.
3. If VS Code's preview still reports **“File does not reside within a trusted folder”**, open the `PVRSWL` project folder as the workspace and reopen `routes/home.html` from that folder. Avoid opening a copied page outside the workspace.
4. On GitHub Pages, Jekyll uses the front matter to publish the same pages at extensionless routes such as `/about-us`.

## Files

- `routes/home.html` — PVR homepage, published at the domain root by GitHub Pages/Jekyll
- `routes/about-us.html` — company story
- `routes/product-specifications.html` — yarn specifications
- `routes/technology-machinery.html` — spinning process and machinery
- `routes/manufacturing.html` — cotton yarn manufacturing process
- `routes/sustainability.html` — sustainability information
- `routes/gallery.html` — photo and video gallery
- `routes/contact-us.html` — contact details and email-draft form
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
6. Replace the supplied logo at `assets/images/PVR Logo.png` to update the header branding, and adjust colors in `assets/css/style.css` as needed.
7. Add your privacy notice if you collect personal data via a web form or analytics.

## Original Fablio theme

The actual Fablio HTML template is sold by ThemeTechMount and is not redistributable from its public demo. It can be purchased at:
https://themeforest.net/item/fablio-textile-industry-html5-template/31971866

The official listing states demo images are not part of the purchased ZIP. If you purchase the theme and upload its files, they can be customized for your licensed use. Do not substitute this starter for a claim of an authorized 100% copy.

## Hosting

The project is plain HTML/CSS/JS and is configured for GitHub Pages. Jekyll front matter maps the home page to `/` and the PVR pages to extensionless paths such as `/about-us` and `/products`. Other static hosts need equivalent rewrite/permalink configuration.