import img5992 from '../assets/images/IMG_5992.jpg'
import img9084 from '../assets/images/IMG_9084.jpg'
import lady1 from '../assets/images/lady1.jpeg'
import twoguysImg from '../assets/images/twoguys.jpeg'
import { SplitSection } from './SplitSection'

const GOLF_IMAGES = [
  { src: img5992, alt: 'Championship golf at Thika Sports Club' },
  { src: lady1, alt: 'Heritage golf at Thika Sports Club' },
  { src: img9084, alt: 'Fairways at Thika Sports Club' },
  { src: twoguysImg, alt: 'Golfers on the course at Thika Sports Club' },
]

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
      images={GOLF_IMAGES}
      eyebrow="In the footsteps of Champions"
      heading="Legendary Golf"
      paragraphs={GOLF_PARAGRAPHS}
      ctaLabel="Read more"
      ctaHref="/golf"
    />
  )
}
