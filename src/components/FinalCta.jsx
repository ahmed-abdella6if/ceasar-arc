import { finalCtaImage } from '../data/content.js'
import { buildWhatsAppUrl } from '../lib/whatsapp.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import SmartImage from './SmartImage.jsx'
import { Reveal } from './Reveal.jsx'
import { WhatsAppIcon } from './Icons.jsx'

export default function FinalCta() {
  const { t } = useLang()
  const url = buildWhatsAppUrl(t.whatsapp.chat)

  return (
    <section className="relative isolate overflow-hidden bg-ink py-32 text-paper sm:py-40 lg:py-52" aria-labelledby="final-cta-title">
      <div className="absolute inset-0 -z-10">
        <SmartImage {...finalCtaImage} className="h-full w-full" />
      </div>
      <div className="absolute inset-0 -z-10 bg-ink/70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/20 to-ink/60" />

      <div className="container-site text-center">
        <Reveal>
          <p className="eyebrow text-paper/60">Start your project</p>
          <h2 id="final-cta-title" className="mx-auto mt-6 max-w-4xl font-display text-4xl font-light leading-tight sm:text-6xl lg:text-7xl">
            {t.cta.title}
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg font-light leading-9 text-paper/75">{t.cta.text}</p>
          <div className="mt-12 flex flex-col items-center gap-4">
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" className="btn-primary !px-10 !py-5 text-base">
                <WhatsAppIcon />
                {t.cta.button}
              </a>
            ) : (
              <>
                <a href="#contact" className="btn-primary !px-10 !py-5 text-base">
                  {t.cta.fallback}
                </a>
                {/* Visible setup reminder while the WhatsApp number is missing */}
                <p role="note" className="border border-paper/30 px-4 py-2 text-xs text-paper/80">
                  {t.cta.notConfigured}
                </p>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
