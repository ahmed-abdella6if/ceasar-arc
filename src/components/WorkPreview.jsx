import { beforeAfterProjects, designs3d, workVideos } from '../data/content.js'
import { ROUTES } from '../lib/router.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import CompareSlider from './CompareSlider.jsx'
import { Reveal, SectionIndex } from './Reveal.jsx'
import { ArrowIcon } from './Icons.jsx'

/** Home page: one featured before/after project plus a way into the full Our Work page. */
export default function WorkPreview() {
  const { t, L } = useLang()
  const p = beforeAfterProjects.find((x) => x.featured) || beforeAfterProjects[0]
  const c = t.workPage.categories
  const categories = [
    { hash: '#before-after', label: c.beforeAfter, count: beforeAfterProjects.length },
    { hash: '#videos', label: c.videos, count: workVideos.length },
    { hash: '#designs-3d', label: c.designs, count: designs3d.length },
  ]

  return (
    <section id="work" className="bg-paper py-24 sm:py-32 lg:py-40" aria-labelledby="work-preview-title">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
        <Reveal className="lg:col-span-5">
          <SectionIndex number="01" label="Selected Work" />
          <h2 id="work-preview-title" className="mt-6 font-display text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
            {t.work.title}
          </h2>
          <p className="mt-6 text-lg font-light leading-9 text-muted">{t.work.text}</p>

          <nav aria-label={t.workPage.categoriesLabel} className="mt-10 border-t border-line">
            <ul>
              {categories.map((cat) => (
                <li key={cat.hash} className="border-b border-line">
                  <a href={ROUTES.work + cat.hash} className="group flex items-center justify-between gap-4 py-4 hover:text-bronze">
                    <span>{cat.label}</span>
                    <span className="flex items-center gap-3 text-sm text-muted group-hover:text-bronze">
                      <span className="font-latin italic">{String(cat.count).padStart(2, '0')}</span>
                      <ArrowIcon className="h-4 w-4 transition-transform duration-500 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href={ROUTES.work} className="btn-dark group mt-10">
            {t.work.viewAll}
            <ArrowIcon className="h-4 w-4 transition-transform duration-500 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </a>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-7">
          <CompareSlider project={p} />
          <p className="mt-5 flex flex-wrap items-baseline gap-x-3 text-sm text-muted">
            <span className="eyebrow text-bronze">{t.work.featured}</span>
            <span className="text-ink">{L(p.title)}</span>
            <span>· {L(p.type)}</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
