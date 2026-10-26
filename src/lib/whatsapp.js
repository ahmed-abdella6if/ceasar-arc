import { site } from '../config/site.js'

const ARABIC_INDIC = '٠١٢٣٤٥٦٧٨٩'
const PERSIAN = '۰۱۲۳۴۵۶۷۸۹'

/** Convert Arabic-Indic / Persian digits to Latin digits. */
export function toLatinDigits(value) {
  return String(value).replace(/[٠-٩۰-۹]/g, (d) => {
    const i = ARABIC_INDIC.indexOf(d)
    return String(i >= 0 ? i : PERSIAN.indexOf(d))
  })
}

/**
 * Normalize a visitor's phone number.
 *
 * Rules (never guesses a country code it can't be sure of):
 *  - Egyptian local mobile  01XXXXXXXXX        → +201XXXXXXXXX
 *  - Egyptian with code     201XXXXXXXXX / 00201… / +201… → +201XXXXXXXXX
 *  - Other international    +<code><number> or 00<code><number> → kept as +<digits>
 *  - Anything else (e.g. bare digits that aren't Egyptian) → invalid,
 *    so we ask the visitor to add their country code instead of inventing one.
 *
 * @returns {{ ok: true, e164: string } | { ok: false }}
 */
export function normalizePhone(raw) {
  const cleaned = toLatinDigits(raw).trim().replace(/[\s\-().‎‏]/g, '')
  if (!cleaned) return { ok: false }

  let hasPlus = cleaned.startsWith('+')
  let digits = cleaned.replace(/^\+/, '')
  if (!/^\d+$/.test(digits)) return { ok: false }

  if (!hasPlus && digits.startsWith('00')) {
    digits = digits.slice(2)
    hasPlus = true
  }

  // Egyptian mobile written locally: 010 / 011 / 012 / 015 + 8 digits
  if (!hasPlus && /^01[0125]\d{8}$/.test(digits)) {
    return { ok: true, e164: `+2${digits}` }
  }

  // Egyptian mobile with country code (with or without "+")
  if (/^201[0125]\d{8}$/.test(digits)) {
    return { ok: true, e164: `+${digits}` }
  }

  // Any other explicit international number (E.164: 8–15 digits, no leading 0)
  if (hasPlus && /^[1-9]\d{7,14}$/.test(digits)) {
    // Reject "+20" numbers that aren't valid Egyptian mobiles/landlines in length
    if (digits.startsWith('20') && !/^20\d{9,10}$/.test(digits)) return { ok: false }
    return { ok: true, e164: `+${digits}` }
  }

  return { ok: false }
}

/** The configured business number, digits only, or '' if not configured / invalid. */
export function getBusinessNumber() {
  const digits = toLatinDigits(site.whatsappNumber || '').replace(/\D/g, '')
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : ''
}

export const isWhatsAppConfigured = () => Boolean(getBusinessNumber())

/** Official click-to-chat URL: https://wa.me/<number>?text=<encoded>. Message templates live in src/i18n/strings.js. */
export function buildWhatsAppUrl(message) {
  const number = getBusinessNumber()
  if (!number) return ''
  return message ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : `https://wa.me/${number}`
}
