import type { ReactNode } from 'react'

interface SplitSectionProps {
  id: string
  theme: 'sage' | 'forest' | 'stone' | 'linen'
  mediaPosition?: 'left' | 'right'
  imageSrc?: string
  imageAlt?: string
  media?: ReactNode
  eyebrow: string
  heading: string
  paragraphs: string[]
  details?: ReactNode
  ctaLabel: string
  ctaHref: string
}

export function SplitSection({
  id,
  theme,
  mediaPosition = 'left',
  imageSrc,
  imageAlt = '',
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

  return (
    <section
      id={id}
      className={`split split--${theme}${isMediaRight ? ' split--media-right' : ''}`}
      aria-labelledby={headingId}
    >
      <div className="split__grid">
        <div className="split__media">
          {media ?? (
            <img
              src={imageSrc}
              alt={imageAlt}
              className="split__image"
              loading="lazy"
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

            <div className="split__actions">
              <a href={ctaHref} className="split__cta">
                {ctaLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
