/**
 * Saves a validated consultation request to Google Sheets (see README.md).
 * Runs in the background: if saving fails, the visitor still continues to WhatsApp.
 * `site.leadsWebhookUrl` is the Apps Script web-app URL; leave it '' to turn saving off.
 */
import { site } from '../config/site.js'

let lastSaved = ''

export function saveLead(lead) {
  const url = String(site.leadsWebhookUrl || '').trim()
  if (!url) return

  const body = JSON.stringify(lead)
  if (body === lastSaved) return // same request submitted twice
  lastSaved = body

  // sendBeacon hands the request to the browser, so it still goes out when WhatsApp takes over the screen
  if (navigator.sendBeacon?.(url, body)) return
  // text/plain + no-cors is what Apps Script accepts from a browser
  fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body }).catch(() => {})
}
