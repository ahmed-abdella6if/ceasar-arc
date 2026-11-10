import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { navLinks, site } from '../config/site.js'
import { buildWhatsAppUrl } from '../lib/whatsapp.js'
import { navHref, useRoute } from '../lib/router.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import Logo from './Logo.jsx'
import { WhatsAppIcon } from './Icons.jsx'

const ease = [0.22, 1, 0.36, 1]

/** EN / عربي switch. Labelled in the language it switches TO. */
export function LanguageToggle({ className = '' }) {
  const { t, lang, toggle } = useLang()
  return (
    <button
      type="button"
      onClick={toggle}
      lang={lang === 'ar' ? 'en' : 'ar'}
      aria-label={t.nav.switchLabel}
      className={`inline-flex h-10 min-w-[2.75rem] items-center justify-center px-2 text-[0.85rem] font-medium transition-colors duration-300 hover:text-bronze-light ${
        lang === 'ar' ? 'font-latin tracking-[0.12em]' : "font-['IBM_Plex_Sans_Arabic']"
      } ${className}`}
    >
      {lang === 'ar' ? 'EN' : 'عربي'}
    </button>
  )
}

export default function Navbar() {
  const { t } = useLang()
  const path = useRoute()
  const current = (id) => (navHref(id) === path ? 'page' : undefined)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll and allow Esc to close while the mobile menu is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const solid = scrolled && !open
  const whatsappUrl = buildWhatsAppUrl(t.whatsapp.chat)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color,padding] duration-500 ease-editorial ${
        solid
          ? 'border-b border-line bg-paper/90 py-3 text-ink backdrop-blur-md'
          : 'border-b border-transparent py-5 text-paper'
      }`}
    >
      <nav className="container-site flex items-center justify-between gap-6" aria-label={t.nav.label}>
        <a href="#home" className="relative z-[60] shrink-0" aria-label={`${site.name} — ${t.nav.home}`} onClick={() => setOpen(false)}>
          <Logo light={!solid} />
        </a>

        <ul className="hidden items-center gap-8 lg:flex xl:gap-9">
          {navLinks.map((id) => (
            <li key={id}>
              <a href={navHref(id)} aria-current={current(id)} className="group relative py-2 text-[0.92rem] font-normal">
                {t.nav[id]}
                <span
                  className={`absolute -bottom-0.5 start-0 h-px bg-current transition-all duration-500 ease-editorial group-hover:w-full ${
                    current(id) ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="relative z-[60] flex items-center gap-2 sm:gap-3">
          <LanguageToggle className={open ? 'text-paper' : ''} />
          <a
            href="#contact"
            className={`hidden sm:inline-flex ${solid ? 'btn-dark' : 'btn-ghost-light'} !px-6 !py-2.5 !text-[0.88rem]`}
          >
            {t.nav.cta}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="-me-2 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.close : t.nav.open}
          >
            <span className="relative block h-3 w-7">
              <span
                className={`absolute end-0 block h-px bg-current transition-all duration-500 ease-editorial ${
                  open ? 'top-1.5 w-7 rotate-45' : 'top-0 w-7'
                }`}
              />
              <span
                className={`absolute end-0 block h-px bg-current transition-all duration-500 ease-editorial ${
                  open ? 'top-1.5 w-7 -rotate-45' : 'top-3 w-5'
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-50 flex flex-col bg-ink text-paper lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="container-site flex flex-1 flex-col justify-between pb-10 pt-28">
              <ul className="space-y-1">
                {navLinks.map((id, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.06 }}
                  >
                    <a
                      href={navHref(id)}
                      aria-current={current(id)}
                      onClick={() => setOpen(false)}
                      className={`flex items-baseline justify-between border-b border-paper/10 py-4 font-display text-3xl font-light ${
                        current(id) ? 'text-bronze-light' : ''
                      }`}
                    >
                      {t.nav[id]}
                      <span className="font-latin text-sm italic text-paper/40">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                className="space-y-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                  {t.nav.cta}
                </a>
                {whatsappUrl && (
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost-light w-full">
                    <WhatsAppIcon /> {t.nav.whatsapp}
                  </a>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
