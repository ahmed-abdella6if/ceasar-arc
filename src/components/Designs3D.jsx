import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { designGroups, designs3d, designViews } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import Dialog from './Dialog.jsx'
import SmartImage from './SmartImage.jsx'
import { Reveal, SectionIndex } from './Reveal.jsx'

const ease = [0.22, 1, 0.36, 1]

/**
 * 3D Designs on the Our Work page: filter by project, grid of renders (shown whole on
 * white, never cropped), and a viewer with previous / next.
 */
export default function Designs3D() {
  const { t, L, isRtl } = useLang()
  const d = t.designs
  const [group, setGroup] = useState('all')
  const items = group === 'all' ? designs3d : designs3d.filter((x) => x.group === group)

  const [index, setIndex] = useState(-1)
  const open = index >= 0
  const close = useCallback(() => setIndex(-1), [])
  const step = useCallback((dir) => setIndex((i) => (i + dir + items.length) % items.length), [items.length])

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

  const groupLabel = (id) => L(designGroups.find((g) => g.id === id)?.label)
  const caption = (item) => `${groupLabel(item.group)} — ${L(designViews[item.view])}`
  const current = items[index]
  const filters = [{ id: 'all', label: d.all, count: designs3d.length }].concat(
    designGroups.map((g) => ({ id: g.id, label: L(g.label), count: designs3d.filter((x) => x.group === g.id).length })),
  )

  return (
    <section id="designs-3d" className="bg-sand/50 py-24 sm:py-32 lg:py-40" aria-labelledby="designs-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionIndex number="03" label="3D Designs" />
            <h2 id="designs-title" className="mt-6 font-display text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
              {d.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-md">
            <p className="font-light leading-8 text-muted">{d.text}</p>
          </Reveal>
        </div>

        <div role="group" aria-label={d.filterLabel} className="mt-12 flex flex-wrap gap-2 sm:mt-16">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={group === f.id}
              onClick={() => setGroup(f.id)}
              className={`border px-4 py-2.5 text-sm transition-colors duration-300 ${
                group === f.id ? 'border-ink bg-ink text-paper' : 'border-ink/15 text-ink hover:border-ink'
              }`}
            >
              {f.label} <span className={group === f.id ? 'text-paper/60' : 'text-muted'}>({f.count})</span>
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((item, i) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease }}
              >
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group block w-full border border-line bg-white text-start transition-shadow duration-500 hover:shadow-[0_24px_60px_-30px_rgba(32,33,30,0.45)]"
                  aria-label={`${d.view}: ${caption(item)}`}
                >
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <SmartImage
                      src={item.thumb}
                      alt={L(item.alt)}
                      className="absolute inset-0 h-full w-full !object-contain p-3 transition-transform duration-[1.2s] ease-editorial group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="flex items-baseline justify-between gap-3 border-t border-line px-4 py-3.5">
                    <span className="text-sm text-ink">{groupLabel(item.group)}</span>
                    <span className="text-xs text-muted">{L(designViews[item.view])}</span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <Dialog open={open} onClose={close} label={current ? caption(current) : d.title} dark className="sm:max-w-6xl">
        {current && (
          <figure>
            <div className="relative aspect-[4/3] bg-white sm:aspect-[16/10]">
              <SmartImage key={current.src} src={current.src} alt={L(current.alt)} className="absolute inset-0 h-full w-full !object-contain p-4" />
            </div>
            <figcaption className="flex items-center justify-between gap-4 p-5 sm:p-6">
              <span>
                <span className="block text-lg">{caption(current)}</span>
                <span className="text-sm text-paper/55">{L(current.alt)}</span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <button type="button" onClick={() => step(-1)} className="flex h-11 w-11 items-center justify-center border border-paper/20 hover:border-paper" aria-label={d.prev}>
                  <svg viewBox="0 0 24 24" className="h-4 w-4 ltr:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                </button>
                <span className="w-14 text-center font-latin text-sm italic text-paper/60" dir="ltr">
                  {index + 1} / {items.length}
                </span>
                <button type="button" onClick={() => step(1)} className="flex h-11 w-11 items-center justify-center border border-paper/20 hover:border-paper" aria-label={d.next}>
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
