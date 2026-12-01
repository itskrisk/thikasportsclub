import { SplitSection } from './SplitSection'

const LOCATION_IMAGE = 'https://assets.mixkit.co/videos/2044/2044-thumb-720-0.jpg'

const LOCATION_PARAGRAPHS = [
  'Set amidst tranquil tree-lined fairways in the fertile highlands of Kiambu County, just 45 minutes north-east of Nairobi, Thika Sports Club offers a serene retreat from city living.',
]

export function LocationSection() {
  return (
    <SplitSection
      id="location"
      theme="stone"
      mediaPosition="left"
      imageSrc={LOCATION_IMAGE}
      imageAlt="Thika Sports Club estate grounds"
      eyebrow="Location"
      heading="Discover Thika"
      paragraphs={LOCATION_PARAGRAPHS}
      details={
        <address className="split__address">
          <strong className="split__address-title">Thika Sports Club</strong>
          <span>Moi Drive, Thika</span>
          <span>P.O. Box 255, 01000 Thika</span>
          <a href="tel:+254202028000" className="split__address-link">
            +254 (0) 20 202 8000
          </a>
          <a
            href="mailto:info@thikasportsclub.co.ke"
            className="split__address-link"
          >
            info@thikasportsclub.co.ke
          </a>
        </address>
      }
      ctaLabel="Click here to find out how to become a member"
      ctaHref="/membership"
    />
  )
}
