import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import heroPoster from '../assets/images/hero-poster.jpg'
import heroVideo from '../assets/images/HEROVIDEO.mp4'
import { ROUTES } from '../routes'
import { CrossfadeImages, type CrossfadeImageItem } from './CrossfadeImages'

const HERO_BOTTOM_LINKS = [
  { label: 'Membership', to: ROUTES.membership },
  { label: 'Careers', to: ROUTES.careers },
  { label: 'Foundation', to: ROUTES.foundation },
]

interface HeroProps {
  titleLine1?: string
  titleLine2?: string
  imageSrc?: string
  imageAlt?: string
  images?: CrossfadeImageItem[]
  showTitle?: boolean
}

export function Hero({
  titleLine1 = 'Live the',
  titleLine2 = 'legacy',
  imageSrc,
  imageAlt = 'Thika Sports Club',
  images,
  showTitle = true,
}: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const hasStaticMedia = Boolean(imageSrc || (images && images.length > 0))

  useEffect(() => {
    if (hasStaticMedia) return
    const video = videoRef.current
    if (!video) return

    const applyPlaybackSettings = () => {
      video.muted = true
      video.defaultMuted = true
      video.volume = 0
      video.playbackRate = 0.43
    }

    applyPlaybackSettings()
    video.addEventListener('loadedmetadata', applyPlaybackSettings)
    video.addEventListener('play', applyPlaybackSettings)

    return () => {
      video.removeEventListener('loadedmetadata', applyPlaybackSettings)
      video.removeEventListener('play', applyPlaybackSettings)
    }
  }, [hasStaticMedia])

  return (
    <section id="top" className="hero" aria-label="Thika Sports Club">
      {images && images.length > 0 ? (
        <CrossfadeImages images={images} className="hero__video" />
      ) : imageSrc ? (
        <img src={imageSrc} alt={imageAlt} className="hero__video" />
      ) : (
        <video
          ref={videoRef}
          className="hero__video"
          src={heroVideo}
          poster={heroPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      )}

      <div className="hero__overlay" aria-hidden="true" />

      {showTitle && (
        <div className="hero__content">
          <h1 className="hero__title">
            {titleLine1}{' '}
            {titleLine2 && (
              <span className="hero__title-break">{titleLine2}</span>
            )}
          </h1>
        </div>
      )}

      <nav className="hero__links" aria-label="Club sections">
        {HERO_BOTTOM_LINKS.map((link) => (
          <Link key={link.label} to={link.to} className="hero__link">
            {link.label}
          </Link>
        ))}
      </nav>
    </section>
  )
}
