/**
 * Meta Pixel (Facebook / Instagram ads) — loaded once, from src/main.jsx.
 *
 * Events sent:
 *   PageView            on page load, and on each move between Home and Our Work (src/lib/router.js);
 *                       #section links and the language switch are not counted
 *   Lead                when the consultation form passes validation and opens WhatsApp
 *                       (see ConsultationForm.jsx) — at most once per page load
 *   Contact             click on a WhatsApp, phone (tel:) or email (mailto:) link
 *   ContactButtonClick  (custom) click on an in-page "Contact / Request a visit" button
 *                       that scrolls to the form — kept separate so it doesn't inflate Contact
 *
 * Privacy: no form contents, names, phone numbers or emails are ever sent. Meta's automatic
 * configuration (which scans buttons and page content) is switched off with `autoConfig`.
 * The Pixel ID lives in src/config/site.js (`metaPixelId`).
 */
import { site } from '../config/site.js'

const PIXEL_ID = String(site.metaPixelId || '').trim()
let initialized = false
let leadSent = false
const lastClick = new Map()

const pageUrl = () => window.location.origin + window.location.pathname

function track(event, params, custom = false) {
  if (!initialized || typeof window.fbq !== 'function') return
  window.fbq(custom ? 'trackCustom' : 'track', event, { page_url: pageUrl(), ...params })
}

/** Official Meta Pixel base code, run once. */
export function initMetaPixel() {
  if (initialized || !PIXEL_ID || typeof window === 'undefined') return
  initialized = true

  if (!window.fbq) {
    /* eslint-disable */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
      }
      if (!f._fbq) f._fbq = n
      n.push = n
      n.loaded = !0
      n.version = '2.0'
      n.queue = []
      t = b.createElement(e)
      t.async = !0
      t.src = v
      s = b.getElementsByTagName(e)[0]
      s.parentNode.insertBefore(t, s)
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js')
    /* eslint-enable */
  }

  // The pixel normally sends a PageView on every URL change, including #section scrolling and the
  // language switch (?lang=). Real page changes are reported by the router instead.
  window.fbq.disablePushState = true
  window.fbq('set', 'autoConfig', false, PIXEL_ID)
  window.fbq('init', PIXEL_ID)
  window.fbq('track', 'PageView')

  // One capture-phase listener for the whole page: fires before navigation and survives re-renders
  document.addEventListener('click', onDocumentClick, true)
}

/** Called by src/lib/router.js when the visitor moves to another page (Home ↔ Our Work). */
export function trackPageView() {
  if (!initialized || typeof window.fbq !== 'function') return
  window.fbq('track', 'PageView')
}

/** Successful consultation request (validated + WhatsApp opened). Sent once per page load. */
export function trackLead(formName) {
  if (leadSent) return
  leadSent = true
  track('Lead', { form_name: formName, content_name: formName, content_category: 'consultation' })
}

function contactMethod(href) {
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//i.test(href)) return 'WhatsApp'
  if (/^tel:/i.test(href)) return 'Phone'
  if (/^mailto:/i.test(href)) return 'Email'
  return ''
}

/** Where on the page the button sits: navbar, footer, or the id of its section. */
function buttonLocation(el) {
  if (el.closest('header')) return 'navbar'
  if (el.closest('footer')) return 'footer'
  if (el.closest('[role="dialog"]')) return 'project_dialog'
  const section = el.closest('section')
  const name = section?.id || section?.getAttribute('aria-labelledby')?.replace(/-title$/, '') || 'page'
  return name.replace(/-/g, '_')
}

function onDocumentClick(e) {
  const link = e.target.closest?.('a[href]')
  if (!link || link.hasAttribute('data-pixel-ignore')) return
  const href = link.getAttribute('href') || ''

  // Ignore repeat events from the same link within 1s (double taps, touch + click)
  const now = Date.now()
  if (now - (lastClick.get(href) || 0) < 1000) return
  lastClick.set(href, now)

  const method = contactMethod(href)
  const button_type = buttonLocation(link)
  if (method) {
    track('Contact', { contact_method: method, button_type, content_name: `${method} - ${button_type}` })
  } else if (href === '#contact') {
    track('ContactButtonClick', { contact_method: 'Consultation form', button_type }, true)
  }
}
