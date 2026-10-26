import { services } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { Reveal, SectionIndex } from './Reveal.jsx'
import { ServiceIcon } from './Icons.jsx'

export default function Services() {
  const { t, L, lang } = useLang()
  const other = lang === 'ar' ? 'en' : 'ar'

  return (
    <section id="services" className="bg-sand py-24 sm:py-32 lg:py-40">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionIndex number="02" label="Services" />
            <h2 className="mt-6 font-display text-4xl font-light leading-[1.25] sm:text-5xl">{t.services.title}</h2>
            <p className="mt-6 max-w-md text-lg font-light leading-9 text-muted">{t.services.text}</p>
            <a href="#contact" className="btn-ghost-dark mt-10">
              {t.nav.cta}
            </a>
          </div>
        </Reveal>

        <div className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:col-span-8">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08} className="group relative bg-sand">
              <article className="relative flex h-full min-h-[18rem] flex-col p-8 transition-colors duration-700 ease-editorial group-hover:bg-paper sm:p-10">
                <div className="flex items-start justify-between">
                  <span className="text-bronze transition-transform duration-700 ease-editorial group-hover:-translate-y-1">
                    <ServiceIcon name={s.icon} className="h-11 w-11" />
                  </span>
                  <span className="font-latin text-sm italic text-muted">0{i + 1}</span>
                </div>
                <div className="mt-auto pt-14">
                  {/* The title in the other language, as a quiet bilingual caption */}
                  <p lang={other} className={`text-sm text-muted ${other === 'en' ? 'font-latin italic' : ''}`}>
                    {s.title[other]}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-normal">{L(s.title)}</h3>
                  <p className="mt-4 leading-8 text-ink/70">{L(s.text)}</p>
                </div>
                <span className="absolute bottom-0 start-0 h-px w-0 bg-bronze transition-all duration-700 ease-editorial group-hover:w-full" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
