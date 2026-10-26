import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { heroImage } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import SmartImage from './SmartImage.jsx'
import ConsultationForm from './ConsultationForm.jsx'
import { ArrowIcon, OfferIcon } from './Icons.jsx'

const ease = [0.22, 1, 0.36, 1]
/* Labels come from src/i18n/strings.js (hero.offers.<id>) */
const offerIds = ['warranty', 'design', 'visit']
const up = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease, delay },
})

export default function Hero() {
  const { t, L } = useLang()
  const h = t.hero
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  return (
    <section id="home" ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y: imageY }}
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease }}
      >
        <SmartImage {...heroImage} alt={L(heroImage.alt)} priority className="h-full w-full" />
      </motion.div>
      {/* Readability: a dark wash concentrated behind the text (start side) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/50 to-ink/30 rtl:bg-gradient-to-l" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/70 via-transparent to-ink/40" />

      <div className="container-site grid flex-1 items-center gap-12 pb-16 pt-28 sm:pt-36 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="lg:col-span-7">
          <motion.p {...up(0.2)} className="eyebrow mb-7 text-paper/75">
            Caesar Architecture <span className="mx-2 text-bronze-light">|</span> Architecture &amp; Finishing
          </motion.p>
          <motion.h1
            {...up(0.35)}
            className="font-display text-[2.6rem] font-light leading-[1.15] tracking-tight sm:text-6xl lg:text-[4.6rem] lg:leading-[1.08] xl:text-[5.2rem]"
          >
            {h.headlineA}
            <br />
            <span className="text-bronze-light">{h.headlineAccent}</span>
            {h.headlineB && ` ${h.headlineB}`}
          </motion.h1>
          <motion.p {...up(0.5)} className="mt-7 max-w-xl text-base font-light leading-8 text-paper/80 sm:text-lg sm:leading-9">
            {h.text}
          </motion.p>
          <motion.ul {...up(0.6)} aria-label={h.offersLabel} className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
            {offerIds.map((id) => (
              <li key={id} className="flex items-center gap-3 border border-paper/20 bg-ink/35 px-4 py-3.5 backdrop-blur-sm">
                <OfferIcon name={id} className="h-6 w-6 shrink-0 text-bronze-light" />
                <span className="text-sm font-medium leading-6 text-paper">{h.offers[id]}</span>
              </li>
            ))}
          </motion.ul>
          <motion.div {...up(0.7)} className="mt-9">
            <a href="#work" className="link-underline group text-sm font-medium text-paper hover:text-bronze-light">
              {h.secondary}
              <ArrowIcon className="h-4 w-4 transition-transform duration-500 ease-editorial ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </a>
          </motion.div>
          <motion.p {...up(0.8)} className="mt-14 hidden max-w-xs text-xs leading-6 text-paper/55 lg:block">
            {h.descriptor}
            <span className="block font-latin text-[0.7rem] uppercase tracking-[0.22em] text-paper/40">Architecture · Interiors · Finishing</span>
          </motion.p>
        </div>

        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.55 }}
        >
          <ConsultationForm />
        </motion.div>
      </div>

      {/* Scroll indicator (desktop) */}
      <motion.a
        href="#work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-paper/70 hover:text-paper lg:flex"
        aria-label={h.scrollLabel}
      >
        <span className="eyebrow text-[0.62rem]">Scroll</span>
        <span className="relative block h-10 w-px overflow-hidden bg-paper/20">
          <span className="animate-scroll-line absolute inset-0 bg-paper" />
        </span>
      </motion.a>
    </section>
  )
}
