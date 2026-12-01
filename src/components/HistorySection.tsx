import { SplitSection } from './SplitSection'

const HISTORY_IMAGE = 'https://assets.mixkit.co/videos/4273/4273-thumb-720-0.jpg'

const HISTORY_PARAGRAPHS = [
  "Founded in 1922 as a recreational haven in the lush highlands north-east of Nairobi, Thika Sports Club introduced its first eight-hole golf layout in 1932 before evolving with Danish architect Troels Ritzou's iconic Alpine Clubhouse in 1973 and expanding to an 18-hole, par-72 championship course in 1996. Take a walk through our history.",
]

export function HistorySection() {
  return (
    <SplitSection
      id="history"
      theme="forest"
      mediaPosition="right"
      imageSrc={HISTORY_IMAGE}
      imageAlt="Heritage fairways at Thika Sports Club"
      eyebrow="A Heritage like no other"
      heading="History of Thika Sports Club"
      paragraphs={HISTORY_PARAGRAPHS}
      ctaLabel="Take a trip through our timeline"
      ctaHref="/timeline"
    />
  )
}
