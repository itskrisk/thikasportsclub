import fac1 from '../assets/images/fac1.jpg'
import gg1 from '../assets/images/gg1.jpeg'
import ducksImg from '../assets/images/ducks.jpeg'
import img5992 from '../assets/images/IMG_5992.jpg'
import img6092 from '../assets/images/IMG_6092.jpg'
import img9084 from '../assets/images/IMG_9084.jpg'
import { Hero } from './Hero'
import { SplitSection } from './SplitSection'

const CLUBHOUSE_HERO_IMAGES = [
  { src: fac1, alt: 'Thika Sports Club Clubhouse and lawn' },
  { src: img6092, alt: 'Scenic grounds at Thika Sports Club' },
  { src: gg1, alt: 'Greens at Thika Sports Club' },
]

const CLUBHOUSE_SECTIONS = [
  {
    id: 'iconic-clubhouse',
    theme: 'sage' as const,
    mediaPosition: 'left' as const,
    imageSrc: fac1,
    imageAlt: 'The Alpine Clubhouse at Thika Sports Club',
    eyebrow: 'Panoramic views & historic charm',
    heading: 'Iconic Alpine Clubhouse',
    paragraphs: [
      'Set beside the manicured fairways and mature highland trees of Thika Sports Club, the Clubhouse affords sweeping views across the course on every side. Designed in its signature Alpine style by Danish architect Troels Ritzou in 1973, it surrounds every dining and social moment with living history.',
    ],
  },
  {
    id: 'trophy-honours',
    theme: 'forest' as const,
    mediaPosition: 'right' as const,
    imageSrc: img5992,
    imageAlt: 'Championship golf heritage and honours at Thika Sports Club',
    eyebrow: 'Explore Trophy Honours & Golf Apparel',
    heading: 'Brandished by Past Champions',
    paragraphs: [
      'Members and their guests can explore the etched honours boards featuring past champions of the Winston Churchill Tournament and historic club trophies. For a touch of retail therapy, visit our Pro Shop for curated golf apparel, equipment, and Thika Sports Club essentials.',
    ],
  },
  {
    id: 'suites',
    theme: 'stone' as const,
    mediaPosition: 'left' as const,
    imageSrc: img6092,
    imageAlt: 'Tranquil grounds and guest suites at Thika Sports Club',
    eyebrow: 'Elegantly appointed rooms & suites',
    heading: 'Suites at Thika',
    paragraphs: [
      'Reside in comfort and quiet privacy in our guest suites, overlooking the tranquil greens and gardens of the Club estate. Enjoy refined furnishings, attentive hospitality, and a serene highland backdrop that enriches your stay with us.',
    ],
  },
  {
    id: 'retreat',
    theme: 'linen' as const,
    mediaPosition: 'right' as const,
    imageSrc: img9084,
    imageAlt: 'Members lounge and social spaces at Thika Sports Club',
    eyebrow: 'Classic elegance & contemporary warmth',
    heading: 'An Exquisite Retreat',
    paragraphs: [
      "Discover the heart of social life at the Members' Lounge and Bar, where timeless club tradition meets effortless contemporary comfort, offering a curated selection of fine wines, single malts, and handcrafted refreshments.",
      'Whether unwinding after eighteen holes or gathering with friends on the terrace at dusk, the lounge promises relaxed elegance and attentive service.',
    ],
  },
  {
    id: 'culinary',
    theme: 'sage' as const,
    mediaPosition: 'left' as const,
    imageSrc: ducksImg,
    imageAlt: 'Dining and lakeside views at Thika Sports Club',
    eyebrow: 'Culinary Mastery, Dining at Thika',
    heading: 'Exquisite culinary craftsmanship',
    paragraphs: [
      'Immerse yourself in a memorable dining experience at Thika Sports Club, where fresh seasonal Kenyan ingredients and culinary craftsmanship sit at the heart of every meal, from relaxed breakfast terraces to evening dining.',
      'Enjoy every course amidst sweeping vistas of the golf course, paired with warm service and an atmosphere of understated luxury.',
    ],
  },
]

export function ClubhousePage() {
  return (
    <>
      <Hero images={CLUBHOUSE_HERO_IMAGES} showTitle={false} />
      {CLUBHOUSE_SECTIONS.map((section) => (
        <SplitSection key={section.id} {...section} />
      ))}
    </>
  )
}
