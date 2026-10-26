import { useCallback, useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext.jsx'
import SmartImage from './SmartImage.jsx'

const clamp = (v) => Math.min(100, Math.max(0, v))

/**
 * Before / after comparison that follows reading direction:
 * "before" sits on the start side (right in Arabic, left in English).
 *
 * `reveal` = how much of BEFORE is visible, in %, measured from the start side:
 *   reveal = 100 → whole frame shows BEFORE
 *   reveal = 0   → whole frame shows AFTER
 *
 * Works with mouse drag, touch drag (vertical page scroll is preserved),
 * click-to-jump, keyboard arrows on the handle, and the before / compare / after buttons.
 */
export default function CompareSlider({ project, className = '' }) {
  const { t, L, isRtl } = useLang()
  const s = t.slider
  const frameRef = useRef(null)
  const [reveal, setReveal] = useState(50)
  const [dragging, setDragging] = useState(false)
  const draggingRef = useRef(false)
  const inView = useInView(frameRef, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()
  const touched = useRef(false)

  // One gentle nudge the first time the slider is seen, to hint that it moves
  useEffect(() => {
    if (!inView || reduceMotion || touched.current) return
    const controls = animate(50, [50, 36, 60, 50], {
      duration: 2.2,
      ease: 'easeInOut',
      delay: 0.4,
      onUpdate: (v) => !touched.current && setReveal(v),
    })
    return () => controls.stop()
  }, [inView, reduceMotion])

  const setFromClientX = useCallback(
    (clientX) => {
      const rect = frameRef.current.getBoundingClientRect()
      const fromLeft = clamp(((clientX - rect.left) / rect.width) * 100)
      setReveal(isRtl ? 100 - fromLeft : fromLeft)
    },
    [isRtl],
  )

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return
    touched.current = true
    draggingRef.current = true
    setDragging(true)
    frameRef.current.setPointerCapture?.(e.pointerId)
    setFromClientX(e.clientX)
  }
  const onPointerMove = (e) => draggingRef.current && setFromClientX(e.clientX)
  const endDrag = (e) => {
    draggingRef.current = false
    setDragging(false)
    frameRef.current.releasePointerCapture?.(e.pointerId)
  }

  // Arrow keys move the divider in the direction pressed on screen
  const onKeyDown = (e) => {
    const step = e.shiftKey ? 15 : 5
    const right = isRtl ? -step : step
    const map = {
      ArrowRight: reveal + right,
      ArrowLeft: reveal - right,
      ArrowUp: reveal + step,
      ArrowDown: reveal - step,
      Home: 100,
      End: 0,
    }
    if (e.key in map) {
      e.preventDefault()
      touched.current = true
      setReveal(clamp(map[e.key]))
    }
  }

  const jump = (v) => {
    touched.current = true
    setReveal(v)
  }

  const hidden = 100 - reveal
  const dividerLeft = isRtl ? hidden : reveal
  // Clip the BEFORE layer down to the start-side strip
  const clip = isRtl ? `inset(0 0 0 ${hidden}%)` : `inset(0 ${hidden}% 0 0)`
  const easing = 'cubic-bezier(0.22, 1, 0.36, 1)'
  const transition = touched.current && !dragging ? `clip-path 0.6s ${easing}, left 0.6s ${easing}` : 'none'
  const shownBefore = Math.round(reveal)
  const mode = reveal >= 99 ? 'before' : reveal <= 1 ? 'after' : 'compare'

  return (
    <div className={className}>
      <div
        ref={frameRef}
        className={`group relative select-none overflow-hidden bg-sand ${
          project.orientation === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3] sm:aspect-[16/10]'
        } ${
          dragging ? 'cursor-grabbing' : 'cursor-ew-resize'
        }`}
        style={{ touchAction: 'pan-y' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="absolute inset-0 transition-transform duration-[1.4s] ease-editorial group-hover:scale-[1.025]">
          {/* AFTER — full frame underneath */}
          <SmartImage
            src={project.afterImage}
            alt={L(project.afterAlt)}
            position={project.afterPosition}
            className="absolute inset-0 h-full w-full"
          />
          {/* BEFORE — revealed on the start side of the divider */}
          <div className="absolute inset-0" style={{ clipPath: clip, transition }}>
            <SmartImage
              src={project.beforeImage}
              alt={L(project.beforeAlt)}
              position={project.beforePosition}
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>

        {/* Labels — always on top, fade only when their side is fully hidden */}
        <span
          className="pointer-events-none absolute start-3 top-3 bg-ink/70 px-3 py-1.5 text-xs font-medium text-paper backdrop-blur-sm transition-opacity duration-300 sm:start-5 sm:top-5"
          style={{ opacity: reveal < 8 ? 0 : 1 }}
        >
          {s.before}
        </span>
        <span
          className="pointer-events-none absolute end-3 top-3 bg-paper/90 px-3 py-1.5 text-xs font-medium text-ink backdrop-blur-sm transition-opacity duration-300 sm:end-5 sm:top-5"
          style={{ opacity: reveal > 92 ? 0 : 1 }}
        >
          {s.after}
        </span>

        {/* Divider + handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-px bg-paper/90 shadow-[0_0_0_0.5px_rgba(32,33,30,0.15)]"
          style={{ left: `${dividerLeft}%`, transition }}
        >
          <div
            role="slider"
            tabIndex={0}
            aria-label={`${s.aria} — ${L(project.title)}`}
            aria-orientation="horizontal"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={shownBefore}
            aria-valuetext={s.valueText(shownBefore)}
            onKeyDown={onKeyDown}
            className={`pointer-events-auto absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper/80 bg-ink/35 text-paper backdrop-blur-md transition-transform duration-300 ${
              dragging ? 'scale-90' : 'group-hover:scale-105'
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </div>
        </div>
      </div>

      {/* Explicit controls — easy on touch screens and for keyboard users */}
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="inline-flex border border-line text-xs" role="group" aria-label={s.modesLabel}>
          {[
            { id: 'before', value: 100 },
            { id: 'compare', value: 50 },
            { id: 'after', value: 0 },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => jump(b.value)}
              aria-pressed={mode === b.id}
              className={`px-4 py-2 transition-colors duration-300 ${
                mode === b.id ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
              }`}
            >
              {s.modes[b.id]}
            </button>
          ))}
        </div>
        <span className="hidden text-xs text-muted sm:inline">{s.hint}</span>
      </div>
    </div>
  )
}
