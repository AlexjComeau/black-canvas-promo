import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Shirt } from 'lucide-react'

type ImgProps = {
  alt: string
  /** Optional real photo. Leave undefined to render the branded placeholder. */
  src?: string
  label?: string
  tone?: 'light' | 'dark'
  icon?: LucideIcon
  className?: string
}

/**
 * Image slot with a branded fallback. Pass `src` to drop in a real photo later;
 * if it is missing or fails to load, an on-brand placeholder is shown instead.
 */
export default function Img({
  alt,
  src,
  label,
  tone = 'light',
  icon: Icon = Shirt,
  className = '',
}: ImgProps) {
  const [failed, setFailed] = useState(false)
  const dark = tone === 'dark'
  const showImage = Boolean(src) && !failed

  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`flex h-full w-full items-center justify-center ${
            dark ? 'bg-ink text-canvas' : 'bg-gradient-to-br from-bone via-canvas to-bone text-ink'
          }`}
        >
          <Icon
            className={`h-16 w-16 ${dark ? 'opacity-30' : 'opacity-20'}`}
            strokeWidth={1.25}
            aria-hidden="true"
          />
          {label ? (
            <span className="pointer-events-none absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-60">
              {label}
            </span>
          ) : null}
        </div>
      )}
    </div>
  )
}
