import tennisImg from '../assets/images/tennis.jpg'
import { SplitSection } from './SplitSection'

const TENNIS_HEALTH_PARAGRAPHS = [
  'Although steeped in history, Thika Sports Club has always endeavoured to provide modern sporting and leisure facilities, inviting Members to nurture body and mind through tennis, squash, lawn bowls, and a holistic approach to health and wellbeing.',
]

export function TennisHealthSection() {
  return (
    <SplitSection
      id="tennis-health"
      theme="linen"
      mediaPosition="right"
      imageSrc={tennisImg}
      imageAlt="Tennis courts and wellness at Thika Sports Club"
      eyebrow="Tennis & Health Club"
      heading="World Class Tennis & Health"
      paragraphs={TENNIS_HEALTH_PARAGRAPHS}
      ctaLabel="Read more"
      ctaHref="/tennis-health"
    />
  )
}
