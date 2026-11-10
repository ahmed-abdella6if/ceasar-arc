/**
 * Minimal client-side routing for the two pages: "/" (Home) and "/work" (Our Work).
 * Plain <a href> links keep working: one document-level listener turns internal
 * links into history navigation, and "#section" links that point at the other
 * page (e.g. "#contact" while on /work) go to that section on Home.
 * The ?lang= parameter is kept on every navigation. vercel.json serves index.html for /work.
 */
import { useEffect, useState } from 'react'
import { trackPageView } from './metaPixel.js'

export const ROUTES = { home: '/', work: '/work' }

/** Navbar / footer link for a nav id: "work" is its own page, the rest are Home sections. */
export const navHref = (id) => (id === 'work' ? ROUTES.work : `#${id}`)

const listeners = new Set()
const normalize = (path) => path.replace(/\/+$/, '') || '/'
export const currentPath = () => normalize(window.location.pathname)

let lastPath = typeof window === 'undefined' ? '/' : currentPath()
function emit() {
  const path = currentPath()
  if (path !== lastPath) {
    lastPath = path
    trackPageView()
  }
  listeners.forEach((fn) => fn(path))
}

export function navigate(to) {
  const url = new URL(to, window.location.href)
  url.search = window.location.search // keep ?lang=
  window.history.pushState(null, '', url)
  emit()
}

export function useRoute() {
  const [path, setPath] = useState(currentPath)
  useEffect(() => {
    listeners.add(setPath)
    return () => listeners.delete(setPath)
  }, [])
  return path
}

function scrollToHash(hash, behavior) {
  const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
  if (el) el.scrollIntoView({ behavior })
  return Boolean(el)
}

/** After a page change: jump straight to the requested #section, or to the top of the new page. */
export function scrollAfterNavigation() {
  if (!scrollToHash(window.location.hash, 'instant')) window.scrollTo({ top: 0, behavior: 'instant' })
}

function onClick(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  const link = e.target.closest?.('a[href]')
  if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return
  const href = link.getAttribute('href')

  if (href.startsWith('#')) {
    // A section that only exists on Home (e.g. #contact from the Our Work page)
    if (href.length > 1 && !document.getElementById(href.slice(1))) {
      e.preventDefault()
      navigate(ROUTES.home + href)
    }
    return
  }
  if (!href.startsWith('/')) return
  const url = new URL(link.href)
  if (url.origin !== window.location.origin) return

  e.preventDefault()
  if (normalize(url.pathname) === currentPath()) {
    // Same page: scroll instead of reloading (and keep ?lang=)
    if (url.hash) {
      window.history.replaceState(null, '', url.hash)
      scrollToHash(url.hash)
    } else {
      window.scrollTo({ top: 0 })
    }
    return
  }
  navigate(url.pathname + url.hash)
}

let started = false
export function initRouting() {
  if (started) return
  started = true
  document.addEventListener('click', onClick)
  window.addEventListener('popstate', emit)
}
