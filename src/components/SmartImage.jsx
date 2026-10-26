import { useState } from 'react'

/**
 * Image with lazy loading, a soft loading tone, and a graceful fallback.
 * If a file is missing (e.g. a renamed photo), an architectural line
 * pattern is shown instead of a broken-image icon.
 */
export default function SmartImage({
  src,
  alt = '',
  position = 'center',
  className = '',
  priority = false,
  draggable = false,
  ...rest
}) {
  const [status, setStatus] = useState('loading')

  if (status === 'error' || !src) {
    return (
      <div
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        className={`bg-sand ${className}`}
        style={{
          backgroundImage:
            'repeating-linear-gradient(135deg, rgba(32,33,30,0.06) 0 1px, transparent 1px 22px)',
        }}
      />
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchpriority={priority ? 'high' : undefined}
      draggable={draggable}
      onLoad={() => setStatus('loaded')}
      onError={() => setStatus('error')}
      className={`object-cover transition-opacity duration-700 ${
        status === 'loaded' ? 'opacity-100' : 'opacity-0'
      } ${className}`}
      style={{ objectPosition: position }}
      {...rest}
    />
  )
}
