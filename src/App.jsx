import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import WorkPreview from './components/WorkPreview.jsx'
import Services from './components/Services.jsx'
import WhyUs from './components/WhyUs.jsx'
import Gallery from './components/Gallery.jsx'
import FinalCta from './components/FinalCta.jsx'
import Footer from './components/Footer.jsx'
import WorkPage from './components/WorkPage.jsx'
import { useLang } from './i18n/LanguageContext.jsx'
import { ROUTES, scrollAfterNavigation, useRoute } from './lib/router.js'

function HomePage() {
  return (
    <>
      {/* The consultation form lives inside the hero so it is the first thing visitors see */}
      <Hero />
      {/* A featured before/after project; the full collection is on the Our Work page */}
      <WorkPreview />
      <Services />
      <WhyUs />
      <Gallery />
      <FinalCta />
    </>
  )
}

export default function App() {
  const { t } = useLang()
  const path = useRoute()
  const isWork = path === ROUTES.work

  useEffect(() => {
    document.title = isWork ? t.workPage.metaTitle : t.meta.title
  }, [isWork, t])

  // New page → its top, or the #section the link asked for. On the first load only a #section
  // needs help (it didn't exist yet when the browser looked for it); otherwise keep the browser's scroll.
  const firstRender = useRef(true)
  useEffect(() => {
    if (!firstRender.current) return scrollAfterNavigation()
    firstRender.current = false
    if (window.location.hash) requestAnimationFrame(scrollAfterNavigation)
  }, [path])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {t.skip}
      </a>
      <Navbar />
      <main id="main">{isWork ? <WorkPage /> : <HomePage />}</main>
      <Footer />
    </>
  )
}
