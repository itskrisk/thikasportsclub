import { QuoteReveal } from './QuoteReveal'

interface QuoteBannerProps {
  id: string
  eyebrow: string
  quote: string
  caption: string
}

export function QuoteBanner({ id, eyebrow, quote, caption }: QuoteBannerProps) {
  const eyebrowId = `${id}-eyebrow`
  const fullQuote = `\u201C${quote}\u201D`

  return (
    <section id={id} className="banner" aria-labelledby={eyebrowId}>
      <div className="banner__texture" aria-hidden="true" />

      <div className="banner__inner">
        <p id={eyebrowId} className="banner__eyebrow">
          {eyebrow}
        </p>

        <blockquote className="banner__quote">
          <QuoteReveal text={fullQuote} />
        </blockquote>

        <p className="banner__caption">{caption}</p>
      </div>
    </section>
  )
}
