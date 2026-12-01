import { SplitSection } from './SplitSection'

const FOUNDATION_IMAGE = 'https://assets.mixkit.co/videos/2040/2040-thumb-720-0.jpg'

const FOUNDATION_PARAGRAPHS = [
  'Guided by our enduring commitment to community and youth development, the Thika Sports Club Foundation supports emerging sporting talent across Thika and the wider Kiambu region. The Foundation draws upon the grounds, coaches, and Members of the Club to provide structured training, mentorship, and competitive pathways that build life skills and help young athletes realize their potential regardless of background.',
  'Through junior golf scholarships at the Club and local school tennis outreach programmes, the Foundation opens our fairways and courts to the next generation of champions.',
]

export function FoundationSection() {
  return (
    <SplitSection
      id="foundation"
      theme="stone"
      mediaPosition="left"
      imageSrc={FOUNDATION_IMAGE}
      imageAlt="Youth coaching and golf at Thika Sports Club"
      eyebrow="Developing the next generation"
      heading="TSP Foundation"
      paragraphs={FOUNDATION_PARAGRAPHS}
      ctaLabel="Read more"
      ctaHref="/foundation"
    />
  )
}
