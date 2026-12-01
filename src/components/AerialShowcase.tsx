const AERIAL_IMAGE = 'https://assets.mixkit.co/videos/41537/41537-thumb-720-0.jpg'

export function AerialShowcase() {
  return (
    <section className="aerial" aria-label="Aerial view of Thika Sports Club">
      <img
        src={AERIAL_IMAGE}
        alt="Aerial view of the golf course grounds"
        className="aerial__image"
        loading="lazy"
      />
    </section>
  )
}
