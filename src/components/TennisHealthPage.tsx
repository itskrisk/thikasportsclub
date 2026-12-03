import tennisImg from '../assets/images/tennis.jpg'
import { Hero } from './Hero'
import { QuoteBanner } from './QuoteBanner'
import { SplitSection } from './SplitSection'

const TENNIS_TOP_SECTIONS = [
  {
    id: 'modern-wellness',
    theme: 'sage' as const,
    mediaPosition: 'left' as const,
    imageSrc: 'https://assets.mixkit.co/videos/869/869-thumb-720-0.jpg',
    imageAlt: 'Tennis courts at Thika Sports Club',
    eyebrow: 'Modern Member Facilities',
    heading: 'Historic Legacy, Modern Wellness',
    paragraphs: [
      'Although steeped in history, Thika Sports Club has always endeavoured to provide modern sporting and leisure facilities, inviting Members to nurture body and mind through tennis, squash, lawn bowls, and a holistic approach to health and wellbeing.',
    ],
  },
  {
    id: 'gym-studio',
    theme: 'forest' as const,
    mediaPosition: 'right' as const,
    imageSrc: 'https://assets.mixkit.co/videos/877/877-thumb-720-0.jpg',
    imageAlt: 'Fitness and studio training at Thika Sports Club',
    eyebrow: 'Personalised Fitness for the Whole Family',
    heading: 'Gym & Studio',
    paragraphs: [
      'At Thika Sports Club, Members enjoy dedicated fitness equipment and structured conditioning tailored to individual goals, ensuring a purposeful and effective workout every time. Our studio timetable also offers activities designed for the whole family, from energetic group sessions to restorative mobility.',
    ],
  },
  {
    id: 'swimming',
    theme: 'stone' as const,
    mediaPosition: 'left' as const,
    imageSrc: 'https://assets.mixkit.co/videos/2044/2044-thumb-720-0.jpg',
    imageAlt: 'Swimming and leisure grounds at Thika Sports Club',
    eyebrow: 'Classic, Leisure & Family-Friendly',
    heading: 'Swimming',
    paragraphs: [
      'Our aquatic spaces offer something for every swimmer, whether completing morning laps, unwinding poolside under the highland sun, or enjoying relaxed weekend afternoons with family and young swimmers.',
    ],
  },
]

const TENNIS_BOTTOM_SECTIONS = [
  {
    id: 'healthclub-cafe',
    theme: 'linen' as const,
    mediaPosition: 'right' as const,
    imageSrc: 'https://assets.mixkit.co/videos/2036/2036-thumb-720-0.jpg',
    imageAlt: 'Terrace dining and refreshments at Thika Sports Club',
    eyebrow: 'Thoughtfully crafted menus with fresh local produce',
    heading: 'HealthClub Café',
    paragraphs: [
      'Our menus are thoughtfully crafted to nourish body and mind, offering a balanced blend of fresh flavours and wholesome nutrition tailored for post-match recovery and relaxed daytime dining.',
    ],
  },
  {
    id: 'creche',
    theme: 'sage' as const,
    mediaPosition: 'left' as const,
    imageSrc: 'https://assets.mixkit.co/videos/2040/2040-thumb-720-0.jpg',
    imageAlt: 'Family spaces at Thika Sports Club',
    eyebrow: 'Parents unwind while children thrive',
    heading: 'Crèche',
    paragraphs: [
      'Our family-focused junior spaces provide a safe and engaging environment for our youngest Members, ensuring they have plenty of fun and socialising opportunities while parents enjoy time on the courts or terrace.',
    ],
  },
]

export function TennisHealthPage() {
  return (
    <>
      <Hero
        imageSrc={tennisImg}
        imageAlt="Tennis courts at Thika Sports Club"
        showTitle={false}
      />

      {TENNIS_TOP_SECTIONS.map((section) => (
        <SplitSection key={section.id} {...section} />
      ))}

      <QuoteBanner
        id="wellness-banner"
        eyebrow="Body, Mind & Fellowship"
        quote="From crisp morning rallies on the courts to unhurried afternoons by the terrace, wellness at Thika Sports Club is woven into everyday life."
        caption="Tennis, squash, lawn bowls, fitness, and family recreation in the serene highlands of Thika."
      />

      {TENNIS_BOTTOM_SECTIONS.map((section) => (
        <SplitSection key={section.id} {...section} />
      ))}
    </>
  )
}
