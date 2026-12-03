import { useEffect, useState } from 'react'

export interface CrossfadeImageItem {
  src: string
  alt: string
}

interface CrossfadeImagesProps {
  images: CrossfadeImageItem[]
  className: string
  intervalMs?: number
}

export function CrossfadeImages({
  images,
  className,
  intervalMs = 6500,
}: CrossfadeImagesProps) {
  const [indices, setIndices] = useState({ active: 0, prev: 0 })

  useEffect(() => {
    if (images.length <= 1) return

    const timer = window.setInterval(() => {
      setIndices(({ active }) => ({
        prev: active,
        active: (active + 1) % images.length,
      }))
    }, intervalMs)

    return () => window.clearInterval(timer)
  }, [images.length, intervalMs])

  if (images.length === 0) return null

  if (images.length === 1) {
    return (
      <img
        src={images[0].src}
        alt={images[0].alt}
        className={className}
        loading="lazy"
      />
    )
  }

  return (
    <>
      {images.map((item, index) => {
        const isActive = index === indices.active
        const isPrev = index === indices.prev && indices.prev !== indices.active
        const stateClass = isActive
          ? ' crossfade__slide--active'
          : isPrev
            ? ' crossfade__slide--prev'
            : ''

        return (
          <img
            key={`${item.src}-${index}`}
            src={item.src}
            alt={item.alt}
            className={`${className} crossfade__slide${stateClass}`}
            aria-hidden={!isActive}
            loading="eager"
            decoding="async"
          />
        )
      })}
    </>
  )
}
