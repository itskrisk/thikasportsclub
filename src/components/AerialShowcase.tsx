import ducksImg from '../assets/images/ducks.jpeg'
import facultyImg from '../assets/images/faculty.jpeg'
import img0642 from '../assets/images/IMG_0642.jpg'
import { CrossfadeImages } from './CrossfadeImages'

const AERIAL_IMAGES = [
  { src: img0642, alt: 'Aerial view of the golf course grounds' },
  { src: ducksImg, alt: 'Wildlife and greens at Thika Sports Club' },
  { src: facultyImg, alt: 'Clubhouse and grounds at Thika Sports Club' },
]

export function AerialShowcase() {
  return (
    <section className="aerial" aria-label="Aerial view of Thika Sports Club">
      <CrossfadeImages images={AERIAL_IMAGES} className="aerial__image" />
    </section>
  )
}
