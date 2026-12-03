import fac1 from '../assets/images/fac1.jpg'
import gg1 from '../assets/images/gg1.jpeg'
import img6092 from '../assets/images/IMG_6092.jpg'
import { SplitSection } from './SplitSection'

const WELCOME_IMAGES = [
  { src: fac1, alt: 'Thika Sports Club Clubhouse and lawn' },
  { src: img6092, alt: 'Scenic grounds at Thika Sports Club' },
  { src: gg1, alt: 'Greens at Thika Sports Club' },
]

const WELCOME_PARAGRAPHS = [
  'Whether the jacaranda and bougainvillea are in bloom along the sweeping approach or the golden highland light settles across the Alpine-style Clubhouse, a timeless experience awaits your arrival at Thika Sports Club, where you cannot help but feel at home.',
  'Established in 1922 as a recreational sanctuary in the fertile highlands north-east of Nairobi, the Club introduced its first eight-hole golf layout in 1932 before Danish architect Troels Ritzou shaped the iconic Clubhouse in 1973 and the grounds blossomed into an 18-hole, par-72 championship course in 1996.',
  'More than a century later, storied competitions such as the Winston Churchill Tournament and premier national golf series continue to grace these fairways, yet Thika Sports Club has always remained, above all, a private home to generations of Members across golf, tennis, squash, and lawn bowls.',
]

export function WelcomeSection() {
  return (
    <SplitSection
      id="welcome"
      theme="sage"
      mediaPosition="left"
      images={WELCOME_IMAGES}
      eyebrow="Unrivalled Excellence"
      heading="Welcome Home"
      paragraphs={WELCOME_PARAGRAPHS}
      ctaLabel="Read more"
      ctaHref="/clubhouse"
    />
  )
}
