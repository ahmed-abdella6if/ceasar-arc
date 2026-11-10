import { useState } from 'react'
import { beforeAfterProjects } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import CompareSlider from './CompareSlider.jsx'
import Dialog from './Dialog.jsx'
import SmartImage from './SmartImage.jsx'
import { Reveal, SectionIndex } from './Reveal.jsx'
import { ArrowIcon } from './Icons.jsx'

/** All before/after projects — shown on the Our Work page (the Home page shows WorkPreview). */
export default function BeforeAfterSection({ id = 'before-after' }) {
  const { t, L } = useLang()
  const [active, setActive] = useState(null)
  const projects = beforeAfterProjects

  return (
    <section id={id} className="bg-paper py-24 sm:py-32 lg:py-40">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionIndex number="01" label="Before / After" />
            <h2 className="mt-6 font-display text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">{t.work.title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg font-light leading-9 text-muted">{t.work.text}</p>
          </Reveal>
        </div>

        <div className="mt-16 space-y-20 sm:mt-24 sm:space-y-28 lg:space-y-36">
          {projects.map((p, i) => {
            const flip = i % 2 === 1
            // Portrait photos get a narrower, taller slider so they aren't cropped to a strip
            const portrait = p.orientation === 'portrait'
            return (
              <article key={p.id} className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14" aria-labelledby={`${p.id}-title`}>
                <Reveal className={`${portrait ? 'mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none' : 'lg:col-span-8'} ${flip ? 'lg:order-2' : ''}`}>
                  <CompareSlider project={p} />
                </Reveal>

                <Reveal delay={0.15} className={`${portrait ? 'lg:col-span-6' : 'lg:col-span-4'} ${flip ? 'lg:order-1' : ''}`}>
                  <div className="flex items-baseline gap-4 border-b border-line pb-5">
                    <span className="font-latin text-5xl italic leading-none text-bronze">0{i + 1}</span>
                    <span className="text-sm text-muted">{L(p.type)}</span>
                  </div>
                  <h3 id={`${p.id}-title`} className="mt-6 font-display text-2xl font-normal leading-snug sm:text-3xl">
                    {L(p.title)}
                  </h3>
                  {p.location && (
                    <p className="mt-3 flex items-center gap-2 text-sm text-muted">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
                        <path d="M12 21s7-6.1 7-11.5A7 7 0 005 9.5C5 14.9 12 21 12 21z" />
                        <circle cx="12" cy="9.5" r="2.5" />
                      </svg>
                      {L(p.location)}
                    </p>
                  )}
                  <p className="mt-6 leading-8 text-ink/75">{L(p.summary)}</p>
                  <button
                    type="button"
                    onClick={() => setActive(p)}
                    className="link-underline group mt-8 text-sm font-medium text-ink hover:text-bronze"
                  >
                    {t.work.details}
                    <ArrowIcon className="h-4 w-4 transition-transform duration-500 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </button>
                </Reveal>
              </article>
            )
          })}
        </div>
      </div>

      <Dialog open={Boolean(active)} onClose={() => setActive(null)} label={active ? L(active.title) : ''} className="sm:max-w-5xl">
        {active && <ProjectDetails project={active} onClose={() => setActive(null)} />}
      </Dialog>
    </section>
  )
}

function ProjectDetails({ project, onClose }) {
  const { t, L } = useLang()
  return (
    <div>
      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
        {[
          { src: project.beforeImage, alt: L(project.beforeAlt), position: project.beforePosition, label: t.slider.before, dark: true },
          { src: project.afterImage, alt: L(project.afterAlt), position: project.afterPosition, label: t.slider.after },
        ].map((img) => (
          <figure key={img.label} className="relative aspect-[4/3] bg-sand">
            <SmartImage src={img.src} alt={img.alt} position={img.position} className="absolute inset-0 h-full w-full" />
            <figcaption
              className={`absolute bottom-3 start-3 px-3 py-1.5 text-xs font-medium ${
                img.dark ? 'bg-ink/75 text-paper' : 'bg-paper/90 text-ink'
              }`}
            >
              {img.label}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-sm text-muted">
            {L(project.type)}
            {project.location && <span> · {L(project.location)}</span>}
          </p>
          <h3 className="mt-3 font-display text-3xl font-light">{L(project.title)}</h3>
          <p className="mt-5 leading-8 text-ink/75">{L(project.summary)}</p>
        </div>
        <div className="lg:col-span-5">
          {project.scope?.length > 0 && (
            <>
              <p className="eyebrow text-muted">Scope</p>
              <ul className="mt-4 divide-y divide-line border-y border-line text-sm">
                {project.scope.map((s) => (
                  <li key={L(s)} className="py-3">
                    {L(s)}
                  </li>
                ))}
              </ul>
            </>
          )}
          <a href="#contact" onClick={onClose} className="btn-dark mt-8 w-full">
            {t.work.similar}
          </a>
        </div>
      </div>
    </div>
  )
}
