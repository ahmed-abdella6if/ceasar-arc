import { navLinks, site } from '../config/site.js'
import { buildWhatsAppUrl } from '../lib/whatsapp.js'
import { navHref } from '../lib/router.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import Logo from './Logo.jsx'
import { LanguageToggle } from './Navbar.jsx'
import { SocialIcon, WhatsAppIcon } from './Icons.jsx'

export default function Footer() {
  const { t, L } = useLang()
  const whatsappUrl = buildWhatsAppUrl(t.whatsapp.chat)
  const social = site.social.filter((s) => s.url)
  const { contact } = site

  return (
    <footer className="border-t border-paper/10 bg-ink text-paper">
      <div className="container-site grid gap-14 py-20 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="sm:col-span-2 lg:col-span-5">
          <a href="#home" aria-label={`${site.name} — ${t.nav.home}`}>
            <Logo light />
          </a>
          <p className="mt-6 max-w-sm leading-8 text-paper/60">{t.brandDescription}</p>
          {social.length > 0 && (
            <ul className="mt-8 flex gap-2">
              {social.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center border border-paper/15 text-paper/70 transition-colors duration-300 hover:border-bronze hover:bg-bronze hover:text-paper"
                  >
                    <SocialIcon id={s.id} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav className="lg:col-span-3" aria-label={t.footer.navLabel}>
          <p className="eyebrow text-paper/40">Navigate</p>
          <ul className="mt-6 space-y-3">
            {navLinks.map((id) => (
              <li key={id}>
                <a href={navHref(id)} className="text-paper/75 transition-colors hover:text-bronze-light">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <p className="eyebrow text-paper/40">Contact</p>
          <ul className="mt-6 space-y-4 text-paper/75">
            {whatsappUrl && (
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-bronze-light">
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>
                    {t.footer.whatsapp}: <span dir="ltr">{contact.phoneDisplay}</span>
                  </span>
                </a>
              </li>
            )}
            {contact.phoneDisplay && (
              <li>
                <a href={`tel:${contact.phoneHref}`} className="hover:text-bronze-light">
                  {t.footer.phone}: <span dir="ltr">{contact.phoneDisplay}</span>
                </a>
              </li>
            )}
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`} className="break-all hover:text-bronze-light" dir="ltr">
                  {contact.email}
                </a>
              </li>
            )}
            {L(contact.address) && <li>{L(contact.address)}</li>}
            {L(contact.hours) && <li>{L(contact.hours)}</li>}
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-site flex flex-col gap-3 py-6 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} <span dir="ltr">{site.name}</span>. {t.footer.rights}
          </p>
          <div className="flex items-center gap-4">
            <p className="font-latin uppercase tracking-[0.2em]">Architecture · Interiors · Finishing</p>
            <LanguageToggle className="!h-8 border border-paper/15 text-paper/70" />
          </div>
        </div>
      </div>
    </footer>
  )
}
