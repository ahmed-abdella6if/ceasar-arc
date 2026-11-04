/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS — the single place for business & contact info
 * ─────────────────────────────────────────────────────────────
 *  Everything that identifies the business (WhatsApp number, phone,
 *  email, social links, address) lives here. Components read from
 *  this file only — never hardcode these values anywhere else.
 */

export const site = {
  name: 'Caesar Architecture',
  tagline: 'Architecture & Finishing',

  /**
   * WhatsApp number that receives consultation requests.
   * International format, digits only: country code + number, no "+", no leading 0.
   * Egyptian example: 01555507238  →  201555507238
   * Leave as '' to disable WhatsApp buttons (the site will show a setup notice).
   */
  whatsappNumber: '201555507238',

  /**
   * Meta (Facebook / Instagram) Pixel ID for ad tracking — see src/lib/metaPixel.js.
   * Leave as '' to turn all Meta tracking off.
   */
  metaPixelId: '2515139542304777',

  /**
   * Google Sheets web-app URL that saves consultation requests — see README.md.
   * Leave as '' to turn saving off (the form still opens WhatsApp).
   */
  leadsWebhookUrl: 'https://script.google.com/macros/s/AKfycbxM7POpZG2XcBm632zao0sh45VoTVOpK2uuKVZyIrIXkKctZhbhALafuX9d0ILkVP7J/exec',

  contact: {
    /** Shown to visitors and used for tel: links. */
    phoneDisplay: '01555507238',
    phoneHref: '+201555507238',
    email: 'Caesararchitecture544@gmail.com',
    /**
     * Office address — leave '' until the owner confirms it; the footer hides empty values.
     * Use { ar: '…', en: '…' } to show it in both languages.
     */
    address: '',
    /** Working hours — leave '' until confirmed. */
    hours: '',
  },

  /** Social links. Remove an entry or set url to '' to hide it. */
  social: [
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/share/1E1A8VHPPD/' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/caesar_architecture' },
    { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@caesadevelopment' },
  ],
}

/** Main navigation — ids must match section ids; labels come from src/i18n/strings.js (nav.<id>). */
export const navLinks = ['home', 'work', 'services', 'about', 'contact']
