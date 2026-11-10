import { motion } from 'framer-motion'
import { beforeAfterProjects, designs3d, workVideos } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import BeforeAfterSection from './BeforeAfterSection.jsx'
import VideoShowcase from './VideoShowcase.jsx'
import Designs3D from './Designs3D.jsx'
import FinalCta from './FinalCta.jsx'

const ease = [0.22, 1, 0.36, 1]
const up = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease, delay },
})

/** /work — every project, organised by category. */
export default function WorkPage() {
  const { t } = useLang()
  const w = t.workPage
  const categories = [
    { id: 'before-after', label: w.categories.beforeAfter, count: beforeAfterProjects.length },
    { id: 'videos', label: w.categories.videos, count: workVideos.length },
    { id: 'designs-3d', label: w.categories.designs, count: designs3d.length },
  ]

  return (
    <>
      <header className="bg-ink pb-16 pt-36 text-paper sm:pb-20 sm:pt-44 lg:pb-24">
        <div className="container-site">
          <motion.p {...up(0.1)} className="eyebrow text-paper/60">
            Caesar Architecture <span className="mx-2 text-bronze-light">|</span> Our Work
          </motion.p>
          <motion.h1 {...up(0.2)} className="mt-6 font-display text-5xl font-light leading-tight sm:text-7xl lg:text-8xl">
            {w.title}
          </motion.h1>
          <motion.p {...up(0.3)} className="mt-6 max-w-2xl text-lg font-light leading-9 text-paper/70">
            {w.text}
          </motion.p>

          <motion.nav {...up(0.4)} aria-label={w.categoriesLabel} className="mt-12">
            <ul className="flex flex-wrap gap-3">
              {categories.map((c, i) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="group inline-flex items-center gap-3 border border-paper/20 px-5 py-3 text-sm transition-colors duration-300 hover:border-bronze hover:bg-bronze"
                  >
                    <span className="font-latin italic text-paper/50 group-hover:text-paper">0{i + 1}</span>
                    {c.label}
                    <span className="text-paper/50 group-hover:text-paper">({c.count})</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        </div>
      </header>

      <BeforeAfterSection />
      <VideoShowcase />
      <Designs3D />
      <FinalCta />
    </>
  )
}
