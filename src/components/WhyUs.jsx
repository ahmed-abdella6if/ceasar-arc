import { aboutImages, principles } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import SmartImage from './SmartImage.jsx'
import { ImageReveal, Reveal, SectionIndex } from './Reveal.jsx'

export default function WhyUs() {
  const { t, L } = useLang()

  return (
    <section id="about" className="overflow-hidden bg-paper py-24 sm:py-32 lg:py-40">
      <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Asymmetric image composition */}
        <div className="relative lg:col-span-6 lg:pe-10">
          <ImageReveal className="aspect-[4/5] w-[86%] sm:w-[78%]">
            <SmartImage {...aboutImages.main} alt={L(aboutImages.main.alt)} className="h-full w-full" />
          </ImageReveal>
          <ImageReveal
            delay={0.25}
            className="absolute -bottom-10 end-0 aspect-square w-[46%] border-[10px] border-paper sm:w-[40%] lg:-bottom-14"
          >
            <SmartImage {...aboutImages.detail} alt={L(aboutImages.detail.alt)} className="h-full w-full" />
          </ImageReveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:pt-10">
          <Reveal>
            <SectionIndex number="03" label="Why Caesar" />
            <h2 className="mt-6 font-display text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">{t.about.title}</h2>
            <p className="mt-7 text-lg font-light leading-9 text-muted">{t.about.text}</p>
          </Reveal>

          <ol className="mt-12 border-t border-line">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title.ar} delay={i * 0.08} className="group grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6">
                <span className="font-latin text-lg italic text-bronze">0{i + 1}</span>
                <div>
                  <h3 className="text-lg font-medium transition-colors duration-500 group-hover:text-bronze">{L(p.title)}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{L(p.text)}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
