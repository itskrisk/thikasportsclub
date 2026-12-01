import { SplitSection } from './SplitSection'

const TENNIS_HEALTH_IMAGE = 'https://assets.mixkit.co/videos/869/869-thumb-720-0.jpg'

const TENNIS_HEALTH_PARAGRAPHS = [
  'Although steeped in history, Thika Sports Club has always endeavoured to provide modern sporting and leisure facilities, inviting Members to nurture body and mind through tennis, squash, lawn bowls, and a holistic approach to health and wellbeing.',
]

export function TennisHealthSection() {
  return (
    <SplitSection
      id="tennis-health"
      theme="linen"
      mediaPosition="right"
      imageSrc={TENNIS_HEALTH_IMAGE}
      imageAlt="Tennis courts and wellness at Thika Sports Club"
      eyebrow="Tennis & Health Club"
      heading="World Class Tennis & Health"
      paragraphs={TENNIS_HEALTH_PARAGRAPHS}
      ctaLabel="Read more"
      ctaHref="/tennis-health"
    />
  )
}
