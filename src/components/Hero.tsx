const HERO_VIDEO_HD = 'https://assets.mixkit.co/videos/4273/4273-1080.mp4'
const HERO_VIDEO_SD = 'https://assets.mixkit.co/videos/4273/4273-360.mp4'
const HERO_POSTER = 'https://assets.mixkit.co/videos/4273/4273-thumb-720-0.jpg'

const HERO_BOTTOM_LINKS = [
  { label: 'Membership', href: '#membership' },
  { label: 'Careers', href: '#careers' },
  { label: 'Foundation', href: '#foundation' },
]

export function Hero() {
  return (
    <section id="top" className="hero" aria-label="Thika Sports Club">
      <video
        className="hero__video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={HERO_POSTER}
      >
        <source src={HERO_VIDEO_HD} type="video/mp4" />
        <source src={HERO_VIDEO_SD} type="video/mp4" />
      </video>

      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__content">
        <h1 className="hero__title">
          Live the <span className="hero__title-break">legacy</span>
        </h1>
      </div>

      <nav className="hero__links" aria-label="Club sections">
        {HERO_BOTTOM_LINKS.map((link) => (
          <a key={link.label} href={link.href} className="hero__link">
            {link.label}
          </a>
        ))}
      </nav>
    </section>
  )
}
