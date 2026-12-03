import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CrossfadeImages, type CrossfadeImageItem } from './CrossfadeImages'

interface SplitSectionProps {
  id: string
  theme: 'sage' | 'forest' | 'stone' | 'linen'
  mediaPosition?: 'left' | 'right'
  imageSrc?: string
  imageAlt?: string
  images?: CrossfadeImageItem[]
  media?: ReactNode
  eyebrow: string
  heading: string
  paragraphs: string[]
  details?: ReactNode
  ctaLabel?: string
  ctaHref?: string
}

export function SplitSection({
  id,
  theme,
  mediaPosition = 'left',
  imageSrc,
  imageAlt = '',
  images,
  media,
  eyebrow,
  heading,
  paragraphs,
  details,
  ctaLabel,
  ctaHref,
}: SplitSectionProps) {
  const headingId = `${id}-heading`
  const isMediaRight = mediaPosition === 'right'
  const resolvedImages: CrossfadeImageItem[] =
    images ?? (imageSrc ? [{ src: imageSrc, alt: imageAlt }] : [])

  return (
    <section
      id={id}
      className={`split split--${theme}${isMediaRight ? ' split--media-right' : ''}`}
      aria-labelledby={headingId}
    >
      <div className="split__grid">
        <div className="split__media">
          {media ?? (
            <CrossfadeImages
              images={resolvedImages}
              className="split__image"
            />
          )}
        </div>

        <div className="split__content">
          <div className="split__inner">
            <p className="split__eyebrow">{eyebrow}</p>
            <h2 id={headingId} className="split__heading">
              {heading}
            </h2>

            <div className="split__body">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {details && <div className="split__details">{details}</div>}

            {ctaLabel && (
              <div className="split__actions">
                {ctaHref ? (
                  ctaHref.startsWith('/') ? (
                    <Link to={ctaHref} className="split__cta">
                      {ctaLabel}
                    </Link>
                  ) : (
                    <a href={ctaHref} className="split__cta">
                      {ctaLabel}
                    </a>
                  )
                ) : (
                  <span className="split__cta">{ctaLabel}</span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

interface DualImageSplitProps {
  id: string
  leftImage: CrossfadeImageItem
  rightImage: CrossfadeImageItem
}

export function DualImageSplit({
  id,
  leftImage,
  rightImage,
}: DualImageSplitProps) {
  return (
    <section id={id} className="split" aria-label="Course photography">
      <div className="split__grid">
        <div className="split__media">
          <img
            src={leftImage.src}
            alt={leftImage.alt}
            className="split__image"
            loading="lazy"
          />
        </div>
        <div className="split__media">
          <img
            src={rightImage.src}
            alt={rightImage.alt}
            className="split__image"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
