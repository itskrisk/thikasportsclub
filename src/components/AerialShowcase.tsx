import img0642 from '../assets/images/IMG_0642.jpg'

export function AerialShowcase() {
  return (
    <section className="aerial" aria-label="Aerial view of Thika Sports Club">
      <img
        src={img0642}
        alt="Aerial view of the golf course grounds"
        className="aerial__image"
        loading="lazy"
      />
    </section>
  )
}
