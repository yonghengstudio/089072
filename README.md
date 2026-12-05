# 089072 Website

A lightweight, responsive static website for [089072.xyz](https://089072.xyz).

## Contents

- `index.html` — complete single-page website
- `assets/css/styles.css` — responsive visual system and layout
- `assets/js/main.js` — language switching and navigation interactions
- `favicon.svg` — website icon
- `robots.txt` and `sitemap.xml` — basic search engine files
- `_headers` — Cloudflare Pages response headers

## Deploy with Cloudflare Pages

This project uses plain HTML, CSS and JavaScript. No build command is required.

Recommended Pages settings:

- Production branch: `main`
- Build command: leave empty
- Build output directory: `/` (repository root)
- Root directory: `/`

After uploading the files to the root of your GitHub repository, commit and push. Cloudflare Pages should deploy the updated site automatically if Git integration is enabled.

## Languages

The language selector supports English, Simplified Chinese and Spanish. The selected language is saved in the visitor's browser when local storage is available.

## Important notes

- The Status section is an informational project-stage display, not a real uptime monitor.
- Projects marked as planned are placeholders for future work, not live services.
- No analytics, tracking scripts, external fonts or third-party JavaScript libraries are included.
- Review `_headers` before adding embedded services that need framing or browser permissions.
