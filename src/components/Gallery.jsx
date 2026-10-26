import { useCallback, useEffect, useState } from 'react'
import { gallery } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import Dialog from './Dialog.jsx'
import SmartImage from './SmartImage.jsx'
import { ImageReveal, Reveal, SectionIndex } from './Reveal.jsx'

/* Desktop spans for the 12-column editorial grid (see `layout` in content.js) */
const layoutClass = {
  feature: 'lg:col-span-6 lg:row-span-2',
  portrait: 'lg:col-span-3 lg:row-span-2',
  stack: 'lg:col-span-3 lg:row-span-1',
  stackWide: 'lg:col-span-3 lg:row-span-1',
}
/* Mobile / tablet proportions (tablet: 2 columns; wide items take the full row) */
const aspectClass = {
  feature: 'aspect-[4/3] sm:col-span-2 sm:aspect-[16/9]',
  portrait: 'aspect-[4/5]',
  stack: 'aspect-[4/5]',
  stackWide: 'aspect-[4/3] sm:col-span-2 sm:aspect-[16/9]',
}

export default function Gallery() {
  const { t, L, lang, isRtl } = useLang()
  const g = t.gallery
  const other = lang === 'ar' ? 'en' : 'ar'
  const [index, setIndex] = useState(-1)
  const open = index >= 0
  const close = useCallback(() => setIndex(-1), [])
  const step = useCallback((d) => setIndex((i) => (i + d + gallery.length) % gallery.length), [])

  useEffect(() => {
    if (!open) return
    // The arrow key pointing in the reading direction moves forward
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') step(isRtl ? 1 : -1)
      if (e.key === 'ArrowRight') step(isRtl ? -1 : 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, step, isRtl])

  const current = gallery[index]

  return (
    <section id="gallery" className="bg-ink py-24 text-paper sm:py-32 lg:py-40" aria-labelledby="gallery-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionIndex number="04" label="Selected Spaces" light />
            <h2 id="gallery-title" className="mt-6 font-display text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
              {g.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-sm">
            <p className="font-light leading-8 text-paper/65">{g.text}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-3 sm:mt-20 sm:grid-cols-2 sm:gap-4 lg:grid-flow-dense lg:auto-rows-[260px] lg:grid-cols-12 xl:auto-rows-[300px]">
          {gallery.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`group relative block overflow-hidden bg-paper/5 text-start lg:aspect-auto ${aspectClass[item.layout]} ${layoutClass[item.layout]}`}
              aria-label={`${g.view}: ${L(item.category)}`}
            >
              <ImageReveal delay={(i % 3) * 0.1} className="absolute inset-0">
                <SmartImage
                  src={item.src}
                  alt={L(item.alt)}
                  position={item.position}
                  className="h-full w-full transition-transform duration-[1.6s] ease-editorial group-hover:scale-[1.06]"
                />
              </ImageReveal>
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/0 to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <span>
                  <span lang={other} className={`block text-xs text-paper/60 ${other === 'en' ? 'font-latin uppercase tracking-[0.24em]' : ''}`}>
                    {item.category[other]}
                  </span>
                  <span className="mt-1 block text-lg">{L(item.category)}</span>
                </span>
                <span className="font-latin text-sm italic text-paper/50">0{i + 1}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={open} onClose={close} label={current ? L(current.category) : g.label} dark className="sm:max-w-6xl">
        {current && (
          <figure>
            <div className="relative aspect-[4/3] bg-ink sm:aspect-[16/10]">
              <SmartImage key={current.src} src={current.src} alt={L(current.alt)} position={current.position} className="absolute inset-0 h-full w-full" />
            </div>
            <figcaption className="flex items-center justify-between gap-4 p-5 sm:p-6">
              <span>
                <span className="block text-lg">{L(current.category)}</span>
                <span className="text-sm text-paper/55">{L(current.alt)}</span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <button type="button" onClick={() => step(-1)} className="flex h-11 w-11 items-center justify-center border border-paper/20 hover:border-paper" aria-label={g.prev}>
                  <svg viewBox="0 0 24 24" className="h-4 w-4 ltr:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                </button>
                <span className="w-12 text-center font-latin text-sm italic text-paper/60" dir="ltr">
                  {index + 1} / {gallery.length}
                </span>
                <button type="button" onClick={() => step(1)} className="flex h-11 w-11 items-center justify-center border border-paper/20 hover:border-paper" aria-label={g.next}>
                  <svg viewBox="0 0 24 24" className="h-4 w-4 ltr:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </Dialog>
    </section>
  )
}
