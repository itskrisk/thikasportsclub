import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import ducksImg from '../assets/images/ducks.jpeg'
import fac1 from '../assets/images/fac1.jpg'
import gg1 from '../assets/images/gg1.jpeg'
import img5992 from '../assets/images/IMG_5992.jpg'
import img6092 from '../assets/images/IMG_6092.jpg'
import lady1 from '../assets/images/lady1.jpeg'
import { ROUTES } from '../routes'

const HERO_LINKS = [
  { label: 'Membership', to: ROUTES.membership },
  { label: 'Careers', to: ROUTES.careers },
  { label: 'Foundation', to: ROUTES.foundation },
]

interface TimelineTextCard {
  year: string
  text: string
}

interface TimelineMedia {
  imageSrc: string
  imageAlt: string
}

type AnchorX = 'center' | 'left' | 'right'

type TimelineRow =
  | { kind: 'full'; card: TimelineTextCard }
  | {
      kind: 'square-rect'
      square: TimelineTextCard
      rect: TimelineMedia
    }
  | {
      kind: 'rect-square'
      rect: TimelineMedia
      square: TimelineTextCard
    }

const TIMELINE_ROWS: TimelineRow[] = [
  {
    kind: 'full',
    card: {
      year: '1922',
      text: 'Thika Sports Club is founded in the fertile highlands north-east of Nairobi, beginning as a social and sporting sanctuary for early agricultural settlers and their families.',
    },
  },
  {
    kind: 'square-rect',
    square: {
      year: '1932',
      text: 'Golf arrives at the Club with the unveiling of the original eight-hole course across the rolling highland grounds.',
    },
    rect: {
      imageSrc: lady1,
      imageAlt: 'Early golf heritage at Thika Sports Club',
    },
  },
  {
    kind: 'rect-square',
    rect: {
      imageSrc: img5992,
      imageAlt: 'Championship fairways and Clubhouse grounds',
    },
    square: {
      year: '1973',
      text: 'Danish architect Troels Ritzou designs and inaugurates the Club’s iconic Alpine-style Clubhouse.',
    },
  },
  {
    kind: 'square-rect',
    square: {
      year: '1996',
      text: 'Under Captain John Meru, the golf layout expands into a full 18-hole, par-72 championship course.',
    },
    rect: {
      imageSrc: gg1,
      imageAlt: '18-hole championship greens at Thika Sports Club',
    },
  },
  {
    kind: 'full',
    card: {
      year: '2000s',
      text: 'The historic Winston Churchill Tournament and premier legs of the national golf series draw Kenya’s finest amateurs and touring professionals to Thika’s tree-lined fairways.',
    },
  },
  {
    kind: 'rect-square',
    rect: {
      imageSrc: img6092,
      imageAlt: 'Centenary greens and tournament grounds at Thika Sports Club',
    },
    square: {
      year: '2022',
      text: 'Centenary celebrations mark 100 years since Thika Sports Club’s founding in 1922.',
    },
  },
  {
    kind: 'square-rect',
    square: {
      year: '2026',
      text: 'More than a century on, the Alpine Clubhouse and 18-hole highland course remain a timeless private home where Members continue to live the legacy.',
    },
    rect: {
      imageSrc: fac1,
      imageAlt: 'Thika Sports Club Clubhouse and lawn today',
    },
  },
]

function getTextAnchor(row: TimelineRow): AnchorX {
  if (row.kind === 'full') return 'center'
  return row.kind === 'square-rect' ? 'left' : 'right'
}

const ANCHOR_PERCENT: Record<AnchorX, number> = {
  left: 18,
  center: 50,
  right: 82,
}

function TextBoxConnector({
  from,
  to,
}: {
  from: AnchorX
  to: AnchorX
}) {
  const x1 = ANCHOR_PERCENT[from]
  const x2 = ANCHOR_PERCENT[to]

  return (
    <div className="tl-connector" aria-hidden="true">
      <svg
        className="tl-connector__svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d={`M ${x1} 0 L ${x1} 50 L ${x2} 50 L ${x2} 100`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span
        className="tl-connector__dot"
        style={{ left: `${x1}%`, top: 0 }}
      />
      <span
        className="tl-connector__dot"
        style={{ left: `${x2}%`, bottom: 0 }}
      />
    </div>
  )
}

function TextCard({ card, wide }: { card: TimelineTextCard; wide?: boolean }) {
  return (
    <article
      className={`tl-card${wide ? ' tl-card--wide' : ' tl-card--square'}`}
    >
      <div className="tl-card__inner">
        <p className="tl-card__year">{card.year}</p>
        <p className="tl-card__text">{card.text}</p>
      </div>
    </article>
  )
}

function MediaCard({ card }: { card: TimelineMedia }) {
  return (
    <div className="tl-media-card">
      <img
        src={card.imageSrc}
        alt={card.imageAlt}
        className="tl-media-card__img"
        loading="lazy"
      />
    </div>
  )
}

export function TimelinePage() {
  return (
    <>
      <section className="tl-hero" aria-labelledby="tl-hero-heading">
        <div className="banner__texture" aria-hidden="true" />

        <div className="tl-hero__content">
          <p className="tl-hero__eyebrow">A Heritage Like No Other</p>
          <h1 id="tl-hero-heading" className="tl-hero__title">
            Our Timeline
          </h1>
          <p className="tl-hero__subtitle">
            Take a scroll through Thika Sports Club&apos;s steeped history.
          </p>
        </div>

        <nav className="hero__links" aria-label="Club sections">
          {HERO_LINKS.map((link) => (
            <Link key={link.label} to={link.to} className="hero__link">
              {link.label}
            </Link>
          ))}
        </nav>
      </section>

      <section className="tl-board" aria-label="Club history timeline">
        <div className="tl-rows">
          {TIMELINE_ROWS.map((row, index) => (
            <Fragment key={index}>
              {index > 0 && (
                <TextBoxConnector
                  from={getTextAnchor(TIMELINE_ROWS[index - 1])}
                  to={getTextAnchor(row)}
                />
              )}

              {row.kind === 'full' ? (
                <div className="tl-row tl-row--full">
                  <TextCard card={row.card} wide />
                </div>
              ) : row.kind === 'square-rect' ? (
                <div className="tl-row tl-row--square-rect">
                  <TextCard card={row.square} />
                  <MediaCard card={row.rect} />
                </div>
              ) : (
                <div className="tl-row tl-row--rect-square">
                  <MediaCard card={row.rect} />
                  <TextCard card={row.square} />
                </div>
              )}
            </Fragment>
          ))}
        </div>

        <div className="tl-closing">
          <img
            src={ducksImg}
            alt="Thika Sports Club grounds"
            className="tl-closing__img"
            loading="lazy"
          />
        </div>
      </section>
    </>
  )
}
