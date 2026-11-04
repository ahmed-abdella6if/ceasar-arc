/**
 * Saves a validated consultation request to Google Sheets (see README.md).
 * Runs in the background: if saving fails, the visitor still continues to WhatsApp.
 * `site.leadsWebhookUrl` is the Apps Script web-app URL; leave it '' to turn saving off.
 */
import { site } from '../config/site.js'

const MAX_ATTEMPTS = 3
const TIMEOUT_MS = 15000
let lastSaved = ''

export function saveLead(lead) {
  const url = String(site.leadsWebhookUrl || '').trim()
  if (!url) return

  const body = JSON.stringify(lead)
  if (body === lastSaved) return // same request submitted twice
  lastSaved = body
  send(url, body, 1)
}

/**
 * Apps Script runs doPost, then answers with a redirect. Stopping at that redirect
 * confirms the script ran, without loading the slower reply page behind it.
 * A request that gets no confirmation is sent again, so it can't be lost silently.
 */
async function send(url, body, attempt) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      redirect: 'manual',
      keepalive: true, // keeps going if WhatsApp takes over the screen
      headers: { 'Content-Type': 'text/plain' }, // what Apps Script accepts from a browser
      body,
      signal: AbortSignal.timeout?.(TIMEOUT_MS),
    })
    if (res.type !== 'opaqueredirect') throw new Error('Not confirmed')
  } catch {
    if (attempt < MAX_ATTEMPTS) setTimeout(() => send(url, body, attempt + 1), attempt * 2000)
  }
}
