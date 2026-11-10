import { useEffect, useRef, useState } from 'react'
import { workVideos } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { Reveal, SectionIndex } from './Reveal.jsx'

/**
 * Site videos on the Our Work page. Nothing downloads until a visitor presses play
 * (preload="none" + poster), only one video plays at a time, and a video pauses
 * when it is scrolled out of view.
 */
export default function VideoShowcase() {
  const { t } = useLang()
  const sectionRef = useRef(null)

  const pauseOthers = (current) => {
    sectionRef.current?.querySelectorAll('video').forEach((v) => v !== current && v.pause())
  }

  return (
    <section ref={sectionRef} id="videos" className="bg-ink py-24 text-paper sm:py-32 lg:py-40" aria-labelledby="videos-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionIndex number="02" label="On Site" light />
            <h2 id="videos-title" className="mt-6 font-display text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
              {t.videos.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-sm">
            <p className="font-light leading-8 text-paper/65">{t.videos.text}</p>
          </Reveal>
        </div>

        <ul className="mx-auto mt-14 grid max-w-sm gap-12 sm:mt-20 sm:max-w-4xl sm:grid-cols-3 sm:gap-5 lg:gap-8">
          {workVideos.map((v, i) => (
            <Reveal as="li" key={v.id} delay={(i % 3) * 0.1}>
              <VideoCard video={v} onPlay={pauseOthers} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function VideoCard({ video, onPlay }) {
  const { t, L } = useLang()
  const ref = useRef(null)
  const [started, setStarted] = useState(false)
  const title = L(video.title)

  // Pause when less than a quarter of the video is on screen
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => entry.intersectionRatio < 0.25 && !el.paused && el.pause(), {
      threshold: [0, 0.25],
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <figure>
      <div className="relative overflow-hidden bg-black" style={{ aspectRatio: video.aspect || '1 / 1' }}>
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-contain"
          poster={video.poster}
          preload="none"
          playsInline
          controls={started}
          controlsList="nodownload"
          aria-label={title}
          onPlay={() => {
            setStarted(true)
            onPlay(ref.current)
          }}
        >
          <source src={video.src} type="video/mp4" />
        </video>

        {!started && (
          <button
            type="button"
            onClick={() => ref.current?.play()}
            className="group absolute inset-0 flex items-center justify-center bg-gradient-to-t from-ink/60 via-ink/0 to-ink/10"
            aria-label={`${t.videos.play}: ${title}`}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-paper/60 bg-ink/30 backdrop-blur-sm transition-all duration-500 ease-editorial group-hover:scale-110 group-hover:border-bronze group-hover:bg-bronze">
              {/* Play triangle always points right, the universal "play" direction */}
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span className="absolute bottom-4 end-4 bg-ink/70 px-2 py-1 font-latin text-xs tracking-wider" dir="ltr">
              {video.duration}
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-5">
        <span className="block text-lg">{title}</span>
        <span className="mt-1 block text-sm leading-7 text-paper/55">{L(video.caption)}</span>
      </figcaption>
    </figure>
  )
}
