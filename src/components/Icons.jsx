/* Minimal 1.25px line icons, drawn for this site (architectural plan language). */

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function ServiceIcon({ name, className = 'h-10 w-10' }) {
  switch (name) {
    case 'interior': // floor plan with furniture
      return (
        <svg viewBox="0 0 48 48" className={className} {...base}>
          <rect x="6" y="6" width="36" height="36" />
          <path d="M6 26h14v16M28 6v10" />
          <rect x="26" y="26" width="10" height="7" rx="1" />
          <path d="M26 36h10M11 11h6v6h-6z" />
        </svg>
      )
    case 'finishing': // trowel / layered surface
      return (
        <svg viewBox="0 0 48 48" className={className} {...base}>
          <path d="M8 34l18-18 8 8-18 18H8z" />
          <path d="M30 12l6-6 6 6-6 6" />
          <path d="M8 42h32" />
          <path d="M14 34l6-6" />
        </svg>
      )
    case 'architecture': // elevation with column grid
      return (
        <svg viewBox="0 0 48 48" className={className} {...base}>
          <path d="M6 42h36M9 42V18L24 7l15 11v24" />
          <path d="M16 42V24M24 42V24M32 42V24M13 24h22" />
        </svg>
      )
    case 'supervision': // set square + checklist
      return (
        <svg viewBox="0 0 48 48" className={className} {...base}>
          <path d="M8 40V8l32 32z" />
          <path d="M14 34V22l12 12z" />
          <path d="M30 10l3 3 7-7" />
        </svg>
      )
    default:
      return null
  }
}

export function OfferIcon({ name, className = 'h-6 w-6' }) {
  switch (name) {
    case 'warranty': // shield with check
      return (
        <svg viewBox="0 0 24 24" className={className} {...base}>
          <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6z" />
          <path d="M8.5 12l2.5 2.5 4.5-5" />
        </svg>
      )
    case 'design': // isometric cube over a plan line
      return (
        <svg viewBox="0 0 24 24" className={className} {...base}>
          <path d="M12 3l7 4v8l-7 4-7-4V7z" />
          <path d="M5 7l7 4 7-4M12 11v8" />
        </svg>
      )
    case 'visit': // location pin
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} {...base}>
          <path d="M12 21s7-6.1 7-11.5A7 7 0 005 9.5C5 14.9 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
      )
  }
}

export function ArrowIcon({ className = 'h-4 w-4' }) {
  // Points "forward": left in Arabic (RTL), right in English (LTR)
  return (
    <svg viewBox="0 0 24 24" className={`${className} ltr:-scale-x-100`} {...base} strokeWidth={1.5}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  )
}

export function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.43 9.43 0 01-4.8-1.31l-.35-.2-3.57.93.96-3.48-.23-.36a9.4 9.4 0 01-1.45-5.02c0-5.2 4.24-9.44 9.46-9.44a9.4 9.4 0 016.68 2.77 9.38 9.38 0 012.77 6.68c0 5.2-4.24 9.43-9.46 9.43zm8.05-17.48A11.3 11.3 0 0012.04.7C5.77.7.66 5.8.66 12.07c0 2 .52 3.96 1.52 5.68L.57 23.64l6.03-1.58a11.35 11.35 0 005.43 1.38h.01c6.27 0 11.37-5.1 11.38-11.37 0-3.04-1.18-5.9-3.33-8.05z" />
    </svg>
  )
}

export function SocialIcon({ id, className = 'h-4 w-4' }) {
  if (id === 'facebook')
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.55V4.63A20.6 20.6 0 0014.25 4.5c-2.24 0-3.77 1.37-3.77 3.88v2.18H7.95v2.94h2.53V21z" />
      </svg>
    )
  if (id === 'instagram')
    return (
      <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={1.5}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
      </svg>
    )
  if (id === 'tiktok')
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M16.6 5.82A4.28 4.28 0 0115.54 3h-3.09v12.4a2.59 2.59 0 01-2.59 2.5 2.6 2.6 0 01-2.59-2.6c0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64A5.7 5.7 0 009.86 21a5.7 5.7 0 005.68-5.7V9.01a7.35 7.35 0 004.3 1.38V7.3s-1.88.09-3.24-1.48z" />
      </svg>
    )
  return null
}
