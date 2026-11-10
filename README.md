# Caesar Architecture — Landing Page

Bilingual landing page for Caesar Architecture: Arabic (RTL, the default) and English (LTR). Built with React, Vite, Tailwind CSS and Framer Motion.
Visitors switch languages with the EN / عربي button in the navbar or footer. The choice is remembered, and `?lang=en` links straight to English.
The consultation form sits in the hero, so it is the first thing visitors see. There is no backend: a valid request is saved to the office's Google Sheet (once `leadsWebhookUrl` is set) and the form opens WhatsApp with a pre-filled message. Visitor details go nowhere else.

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
| WhatsApp number, phone, email, address, hours, social links, Meta Pixel ID, Google Sheet URL | `src/config/site.js` |
| Our Work page: before/after projects, site videos, 3D designs; also the gallery, hero, about and CTA images, services, principles, contact times and the other form dropdown options (text as `{ ar, en }`) | `src/data/content.js` |
| All interface text in both languages (hero slogan and offers, form labels and errors), plus the WhatsApp message templates | `src/i18n/strings.js` |
| Phone normalization and the wa.me link | `src/lib/whatsapp.js` |
| Logo and favicon files | `public/brand/` |
| Page title, SEO description, Open Graph tags | `index.html` |

### Pages

The site has two pages: Home (`/`) and Our Work (`/work`). Home shows one featured before/after project (`featured: true` in `beforeAfterProjects`) with links into Our Work. Our Work has three categories: Before & After, Site Videos and 3D Designs. Routing is in `src/lib/router.js`, with no extra library. Plain `<a href>` links work, and a `#section` link that only exists on Home (such as `#contact`) opens Home at that section. `vercel.json` serves the app for `/work`, so the link can be opened or shared directly.

### Adding videos and 3D designs

- **Videos:** put an MP4 in `public/videos/` with a poster image, and add it to `workVideos` in `src/data/content.js`, including `aspect` (for example `'9 / 16'` for phone videos). Keep each file under about 15 MB. To prepare a phone video:
  ```bash
  ffmpeg -i input.mp4 -c:v libx264 -crf 23 -preset slow -vf "scale=608:1080,setsar=1" -movflags +faststart -c:a aac -b:a 96k output.mp4
  ```
  `setsar=1` matters: some phone exports store portrait video as a square with stretched pixels.
- **3D designs:** put a full image (up to 1600px) and a small one (`-sm`, up to 800px) in `public/images/3d/`, then add a `design(...)` line to `designs3d`. Use an existing `group` or add one to `designGroups`.

### Replacing the placeholder photos

The before/after section uses the office's real project photos from `public/images/projects/`. Every file in `public/images/placeholders/` (hero, about, gallery, final CTA) is still an Unsplash stock photo, not a Caesar Architecture project. The site no longer shows any "illustrative images" note, so replace these with real photos before launch.

Every project listed in `beforeAfterProjects` gets a slider. For an upright photo, set `orientation: 'portrait'` so it gets a taller frame.

1. Copy the real photos into `public/images/projects/`.
2. In `src/data/content.js`, change the matching path (`src`, `beforeImage`, `afterImage`). Each one is marked `// PLACEHOLDER`.
3. If a crop looks off, adjust the matching `position` / `beforePosition` / `afterPosition` value (CSS `object-position`, for example `'50% 30%'`).

For the before/after slider, use two photos taken from the same angle. Landscape photos at least 1600px wide work best. The layout ratios are fixed, so photos of any size will fit.

## Saving leads to Google Sheets

Each valid form request becomes a row in a sheet the office owns. The row is saved when the form opens WhatsApp, even if the visitor then doesn't press Send. If saving fails, the visitor still continues to WhatsApp.

1. Create a new Google Sheet with the account that should own the leads.
2. Open **Extensions → Apps Script**, delete the sample code, paste all of `google-apps-script/leads.gs`, and save.
3. Click **Deploy → New deployment**, choose **Web app**, set **Execute as: Me** and **Who has access: Anyone**, then **Deploy** and approve the permissions.
4. Copy the **Web app URL** (it ends in `/exec`) into `leadsWebhookUrl` in `src/config/site.js`, then push.

"Anyone" lets the site send rows without a login. It does not let anyone read the sheet, which stays private to the people you share it with. After changing the script, use **Deploy → Manage deployments → Edit → New version**, or the old code keeps running.

The web-app URL is visible in the site's code, so someone could send fake rows. The script checks every field and ignores requests that fill the hidden spam field. If fake rows appear, create a new deployment and update the URL.

## Meta Pixel (Facebook / Instagram ads)

The Pixel ID is `metaPixelId` in `src/config/site.js` (set it to `''` to turn tracking off). The code is in `src/lib/metaPixel.js` and starts once from `src/main.jsx`.

| Event | When it fires | Parameters |
| --- | --- | --- |
| `PageView` | Once per visit (the site is one page; `#section` links and the language switch are not counted as new pages) | — |
| `Lead` | The consultation form passes validation and opens WhatsApp. Once per page load. Not sent for invalid submits or the "open WhatsApp again" link | `form_name`, `content_name`, `content_category`, `page_url` |
| `Contact` | Click on any WhatsApp, phone (`tel:`) or email (`mailto:`) link | `contact_method` (WhatsApp / Phone / Email), `button_type` (navbar, footer, final_cta…), `content_name`, `page_url` |
| `ContactButtonClick` (custom) | Click on a "Contact / Request a visit" button that scrolls to the form | `contact_method`, `button_type`, `page_url` |

No form contents, names, phone numbers or emails are sent. Repeated clicks on the same link within one second count once.

**Test with Meta Pixel Helper (Chrome extension):** open the live site, click the extension. You should see `PageView`. Click a WhatsApp / phone / email link and you should see `Contact` with its parameters. Submit the form with valid details and you should see `Lead`.

**Verify in Events Manager:** Events Manager → your Pixel → **Test events**, enter the site URL, and repeat the clicks above. Events show within seconds. The **Overview** tab shows them within about 20 minutes.

## Before deploying

- Confirm the four services and the before/after project titles and descriptions with the owner.
- Add the office address and working hours in `src/config/site.js` if they should be shown.
- Once the domain is known, set absolute URLs for `og:image` and `canonical` in `index.html`.
- Deploy `/dist` to any static host (Netlify, Vercel, Cloudflare Pages, and so on).
