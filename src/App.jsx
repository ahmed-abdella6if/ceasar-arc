import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import BeforeAfterSection from './components/BeforeAfterSection.jsx'
import Services from './components/Services.jsx'
import WhyUs from './components/WhyUs.jsx'
import Gallery from './components/Gallery.jsx'
import FinalCta from './components/FinalCta.jsx'
import Footer from './components/Footer.jsx'
import { useLang } from './i18n/LanguageContext.jsx'

export default function App() {
  const { t } = useLang()
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {t.skip}
      </a>
      <Navbar />
      <main id="main">
        {/* The consultation form lives inside the hero so it is the first thing visitors see */}
        <Hero />
        <BeforeAfterSection />
        <Services />
        <WhyUs />
        <Gallery />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
