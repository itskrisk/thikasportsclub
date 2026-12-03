import img5992 from '../assets/images/IMG_5992.jpg'
import img9084 from '../assets/images/IMG_9084.jpg'
import lady1 from '../assets/images/lady1.jpeg'
import twoguysImg from '../assets/images/twoguys.jpeg'
import { Hero } from './Hero'
import { DualImageSplit, SplitSection } from './SplitSection'

const GOLF_HERO_IMAGES = [
  { src: img5992, alt: 'Championship golf at Thika Sports Club' },
  { src: lady1, alt: 'Heritage golf at Thika Sports Club' },
  { src: img9084, alt: 'Fairways at Thika Sports Club' },
  { src: twoguysImg, alt: 'Golfers on the course at Thika Sports Club' },
]

const GOLF_TOP_SECTIONS = [
  {
    id: 'golf-academy',
    theme: 'sage' as const,
    mediaPosition: 'left' as const,
    imageSrc: 'https://assets.mixkit.co/videos/2036/2036-thumb-720-0.jpg',
    imageAlt: 'Golf practice and instruction at Thika Sports Club',
    eyebrow: 'The Thika Golf Academy',
    heading: 'Where Ambition Meets Achievement',
    paragraphs: [
      'Our practice grounds and golf tuition at Thika Sports Club provide a welcoming destination for instruction and refinement. Featuring dedicated practice bays, short-game greens, and experienced PGA Professionals, we offer tailored coaching designed to inspire and elevate golfers of all levels, whether learning in a group or honing your swing individually.',
    ],
  },
  {
    id: 'championship-home',
    theme: 'forest' as const,
    mediaPosition: 'right' as const,
    imageSrc: 'https://assets.mixkit.co/videos/2029/2029-thumb-720-0.jpg',
    imageAlt: 'Championship golf at Thika Sports Club',
    eyebrow: 'Legendary Golf',
    heading: 'The Home of Golfing Champions',
    paragraphs: [
      'Thika Sports Club has been known as a home of golfing champions since its earliest fairways were laid out in 1932. Over the decades, celebrated regional and national championships have graced the Club, testing the finest players across Kenya and East Africa.',
      'Members and their guests enjoy the privilege of playing our 18-hole, par-72 championship course and walking in the footsteps of champions every day.',
    ],
  },
  {
    id: 'timeless-excellence',
    theme: 'stone' as const,
    mediaPosition: 'left' as const,
    imageSrc: 'https://assets.mixkit.co/videos/2040/2040-thumb-720-0.jpg',
    imageAlt: '18-hole championship golf course at Thika Sports Club',
    eyebrow: '18-Hole Championship Course',
    heading: 'Timeless Golfing Excellence',
    paragraphs: [
      'Beginning as an eight-hole layout in 1932 and expanding into a full 18-hole, par-72 championship course in 1996 under Captain John Meru, the layout winds gracefully through mature indigenous trees, highland contours, and carefully sculpted greens.',
    ],
  },
]

const GOLF_BANNER_IMAGE =
  'https://assets.mixkit.co/videos/41537/41537-thumb-720-0.jpg'

export function GolfPage() {
  return (
    <>
      <Hero images={GOLF_HERO_IMAGES} showTitle={false} />

      {GOLF_TOP_SECTIONS.map((section) => (
        <SplitSection key={section.id} {...section} />
      ))}

      <section className="aerial" aria-label="Golf course panorama">
        <img
          src={GOLF_BANNER_IMAGE}
          alt="Panoramic view of the golf grounds"
          className="aerial__image"
          loading="lazy"
        />
      </section>

      <SplitSection
        id="tournaments"
        theme="linen"
        mediaPosition="right"
        imageSrc="https://assets.mixkit.co/videos/2044/2044-thumb-720-0.jpg"
        imageAlt="Prestigious golf tournaments at Thika Sports Club"
        eyebrow="Hosting Prestigious Tournaments Since 1932"
        heading="Storied Championship Heritage"
        paragraphs={[
          "From the historic Winston Churchill Tournament to premier legs of the NCBA Golf Series and national amateur championships, Thika Sports Club has proudly hosted some of Kenya's most respected golfing trophies across generations.",
        ]}
      />

      <SplitSection
        id="footsteps"
        theme="sage"
        mediaPosition="left"
        imageSrc="https://assets.mixkit.co/videos/4273/4273-thumb-720-0.jpg"
        imageAlt="Golfing icons and heritage at Thika Sports Club"
        eyebrow="Icons Who Made History at Thika"
        heading="Footsteps of Champions"
        paragraphs={[
          'Across more than a century of play, distinguished guests, national captains, and leading East African golfers have left their mark on these fairways, shaping a proud sporting tradition.',
          "Every round connects today's Members with the players and moments that built Thika Sports Club's enduring legacy.",
        ]}
      />

      <DualImageSplit
        id="golf-gallery"
        leftImage={{
          src: 'https://assets.mixkit.co/videos/2036/2036-thumb-720-0.jpg',
          alt: 'Morning light across the fairways',
        }}
        rightImage={{
          src: 'https://assets.mixkit.co/videos/2029/2029-thumb-720-0.jpg',
          alt: 'Putting green at Thika Sports Club',
        }}
      />

      <SplitSection
        id="golf-innovation"
        theme="forest"
        mediaPosition="right"
        imageSrc="https://assets.mixkit.co/videos/2040/2040-thumb-720-0.jpg"
        imageAlt="Course conditioning and golf coaching at Thika Sports Club"
        eyebrow="Course Care, Coaching & Custom Fitting"
        heading="Golf Innovation"
        paragraphs={[
          "Our championship greens are meticulously maintained year-round to deliver true, consistent putting surfaces throughout Kenya's changing highland seasons.",
          'Complemented by structured swing analysis, short-game clinics, and bespoke club-fitting guidance through our Golf Shop, every detail supports your best round.',
        ]}
      />
    </>
  )
}
