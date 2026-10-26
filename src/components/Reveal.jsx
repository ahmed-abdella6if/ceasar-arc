import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/** Fade-up on scroll. Framer's MotionConfig turns this into a plain fade for reduced-motion users. */
export function Reveal({ as = 'div', delay = 0, y = 28, className, children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Image curtain reveal: the frame wipes open while the photo settles from a slight zoom. */
export function ImageReveal({ className = '', children, delay = 0 }) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.2, ease, delay }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1.6, ease, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

/** Section label: "02 — Before / After" style index used across sections. */
export function SectionIndex({ number, label, light = false }) {
  return (
    <div className={`flex items-center gap-4 ${light ? 'text-paper/60' : 'text-muted'}`}>
      <span className="font-latin text-sm italic">{number}</span>
      <span className={`h-px w-10 ${light ? 'bg-paper/30' : 'bg-ink/20'}`} />
      <span className="eyebrow">{label}</span>
    </div>
  )
}
