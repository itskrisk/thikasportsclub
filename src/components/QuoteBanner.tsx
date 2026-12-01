interface QuoteBannerProps {
  id: string
  eyebrow: string
  quote: string
  caption: string
}

export function QuoteBanner({ id, eyebrow, quote, caption }: QuoteBannerProps) {
  const eyebrowId = `${id}-eyebrow`

  return (
    <section id={id} className="banner" aria-labelledby={eyebrowId}>
      <div className="banner__texture" aria-hidden="true" />

      <div className="banner__inner">
        <p id={eyebrowId} className="banner__eyebrow">
          {eyebrow}
        </p>

        <blockquote className="banner__quote">&ldquo;{quote}&rdquo;</blockquote>

        <p className="banner__caption">{caption}</p>
      </div>
    </section>
  )
}
