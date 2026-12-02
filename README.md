# Brew Lab — Coffee, Engineered

View Live Website - https://manish19mk.github.io/brew-lab/

A responsive single-page specialty coffee website template with a centralized customer configuration file.

## Package files
- `index.html` — page structure, styles, and interactions
- `config.js` — business name, branding, colours, menu, hours, contact details, and external links
- `README.md` — setup and customization guide

## Quick start
1. Keep `index.html` and `config.js` in the same folder.
2. Preview in a modern browser. Use a local web server or static host for reliable module/CDN behaviour.
3. Open `config.js` and replace the demo business details.
4. Replace remaining editorial/story copy and demo statistics in `index.html` with customer-approved content.
5. Add real booking, directions, and social URLs.
6. Connect the newsletter endpoint or remove the newsletter form.

## Customer configuration
The `config.js` file controls:
- Business name, tagline, eyebrow text, and page title
- Location, address, coordinates, opening-hours summary, copyright, and footer credit
- Hero introduction and SEO description
- Core theme colour variables
- Six menu item names, descriptions, prices, and accent colours
- Three opening-hours rows
- Booking, directions, social links, and newsletter endpoint

Text settings are inserted as text. `addressHtml` and `footerAddressHtml` support `<br>` line breaks; only enter trusted markup.

## Remaining content edits
Longer editorial content remains in `index.html`, including story paragraphs, section headings, method copy, tasting description, and demo extraction readout. Review these manually for each customer. Demo statistics should only be retained if accurate for the business.

## Newsletter
The form does not store or send email addresses by itself. Set `newsletterEndpoint` to an HTTPS endpoint that accepts a JSON POST body such as `{ "email": "customer@example.com" }`. The endpoint should validate and securely store addresses and provide appropriate consent, privacy, and unsubscribe handling. Do not put secret API keys in `config.js`; browser-side code is public.

## External dependencies and commercial use
Google Fonts and Three.js load from external CDNs, so internet access is required for those resources. Check third-party terms and licensing, and verify that every font, library, image, and other asset is cleared for commercial redistribution before selling or deploying the template.

## Pre-launch checklist
- Replace fictional Brooklyn details and all demo menu, prices, copy, and statistics.
- Confirm the menu has no more than six entries unless the HTML is extended.
- Add working booking, directions, and social URLs.
- Connect and test newsletter integration, or remove the signup form.
- Test current desktop and mobile browsers, keyboard navigation, reduced-motion settings, mobile performance, WebGL fallback, SEO metadata, and accessibility.
- Add the business privacy policy and legally required consent notices.

## Phase 4 performance notes
- The main UI animation loop pauses when the browser tab is hidden.
- The WebGL scene is capped at approximately 30 frames per second.
- WebGL antialiasing is disabled on mobile-sized screens and pixel ratio is capped more conservatively.
- The WebGL scene pauses in hidden tabs and renders a single still frame when reduced motion is enabled.
- Open Graph title/description metadata is included and follows the configured business name and description.
- No raster `<img>` elements are currently present in this HTML, so image lazy-loading is not applicable to this version.

## Copyright & Usage

Copyright © 2026 MERSKOVA. All rights reserved.

Brew Lab is an independent portfolio demonstration project.

The source code and original design assets are publicly available for portfolio viewing and evaluation only.

No permission is granted to reproduce, redistribute, modify, or commercially exploit this project or any substantial part of it without prior written permission from the rights holder.

Third-party libraries, fonts, and assets remain subject to their respective licences.
