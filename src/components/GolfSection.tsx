import { SplitSection } from './SplitSection'

const GOLF_IMAGE = 'https://assets.mixkit.co/videos/2029/2029-thumb-720-0.jpg'

const GOLF_PARAGRAPHS = [
  "Thika Sports Club's tour de force, naturally, is our 18-hole, par-72 championship golf course, painstakingly maintained and framed by mature indigenous trees and highland fairways. Steeped in history since 1932, the layout promises the perfect balance of challenge, prestige, and playability among natural beauty and excellent company.",
  'From storied competitions such as the Winston Churchill Tournament and premier national golf series to our dedicated practice facilities, the Club remains a celebrated destination for championship play and golf instruction.',
]

export function GolfSection() {
  return (
    <SplitSection
      id="golf"
      theme="forest"
      mediaPosition="right"
      imageSrc={GOLF_IMAGE}
      imageAlt="Championship golf at Thika Sports Club"
      eyebrow="In the footsteps of Champions"
      heading="Legendary Golf"
      paragraphs={GOLF_PARAGRAPHS}
      ctaLabel="Read more"
      ctaHref="/golf"
    />
  )
}
