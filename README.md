# Caesar Architecture — Landing Page

Bilingual landing page for Caesar Architecture: Arabic (RTL, the default) and English (LTR). Built with React, Vite, Tailwind CSS and Framer Motion.
Visitors switch languages with the EN / عربي button in the navbar or footer. The choice is remembered, and `?lang=en` links straight to English.
The consultation form sits in the hero, so it is the first thing visitors see. There is no backend: the form opens WhatsApp with a pre-filled message, and the site never stores or sends visitor data anywhere else.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in /dist
npm run preview  # preview the production build
```

## Where to edit things

| What | File |
| --- | --- |
| WhatsApp number, phone, email, address, hours, social links | `src/config/site.js` |
| Before/after projects, gallery, hero, about and CTA images, services, principles, contact times, form governorates (text as `{ ar, en }`) | `src/data/content.js` |
| All interface text in both languages (hero slogan and offers, form labels and errors), plus the WhatsApp message templates | `src/i18n/strings.js` |
| Phone normalization and the wa.me link | `src/lib/whatsapp.js` |
| Logo and favicon files | `public/brand/` |
| Page title, SEO description, Open Graph tags | `index.html` |

### Replacing the placeholder photos

The before/after section uses the office's real project photos from `public/images/projects/`. Every file in `public/images/placeholders/` (hero, about, gallery, final CTA) is still an Unsplash stock photo, not a Caesar Architecture project. The site no longer shows any "illustrative images" note, so replace these with real photos before launch.

Every project listed in `beforeAfterProjects` gets a slider. For an upright photo, set `orientation: 'portrait'` so it gets a taller frame.

1. Copy the real photos into `public/images/projects/`.
2. In `src/data/content.js`, change the matching path (`src`, `beforeImage`, `afterImage`). Each one is marked `// PLACEHOLDER`.
3. If a crop looks off, adjust the matching `position` / `beforePosition` / `afterPosition` value (CSS `object-position`, for example `'50% 30%'`).

For the before/after slider, use two photos taken from the same angle. Landscape photos at least 1600px wide work best. The layout ratios are fixed, so photos of any size will fit.

## Before deploying

- Confirm the four services and the before/after project titles and descriptions with the owner.
- Add the office address and working hours in `src/config/site.js` if they should be shown.
- Once the domain is known, set absolute URLs for `og:image` and `canonical` in `index.html`.
- Deploy `/dist` to any static host (Netlify, Vercel, Cloudflare Pages, and so on).
