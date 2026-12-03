import { SplitSection } from './SplitSection'

const LOCATION_MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5702.305374868431!2d37.06539913896775!3d-1.0131127399069422!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f4c3e9ec222ed%3A0x3ba347355aecc204!2sThika%20Sports%20Club!5e0!3m2!1sen!2s!4v1796278167976!5m2!1sen!2s'

const LOCATION_PARAGRAPHS = [
  'Set amidst tranquil tree-lined fairways in the fertile highlands of Kiambu County, just 45 minutes north-east of Nairobi, Thika Sports Club offers a serene retreat from city living.',
]

export function LocationSection() {
  return (
    <SplitSection
      id="location"
      theme="stone"
      mediaPosition="left"
      media={
        <iframe
          src={LOCATION_MAP_SRC}
          title="Thika Sports Club location map"
          className="split__map"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      }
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
