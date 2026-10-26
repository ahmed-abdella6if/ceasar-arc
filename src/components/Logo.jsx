import { site } from '../config/site.js'

/**
 * Caesar Architecture wordmark: the calligraphic "C" mark (from the owner's logo,
 * /public/brand) plus the name set in an italic serif to echo the original lockup.
 */
export default function Logo({ light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`} dir="ltr">
      <img
        src={light ? '/brand/logo-mark-light.png' : '/brand/logo-mark-dark.png'}
        alt=""
        width="38"
        height="36"
        className="h-9 w-auto transition-opacity duration-500"
      />
      <span className="flex flex-col leading-none">
        <span className="font-latin text-[1.05rem] font-medium uppercase italic tracking-[0.14em]">
          Caesar
        </span>
        <span className="mt-1 font-latin text-[0.62rem] uppercase tracking-[0.34em] opacity-70">
          Architecture
        </span>
      </span>
      <span className="sr-only">{site.name}</span>
    </span>
  )
}
