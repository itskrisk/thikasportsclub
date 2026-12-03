import { useEffect, useRef, useState } from 'react'

interface QuoteRevealProps {
  text: string
}

export function QuoteReveal({ text }: QuoteRevealProps) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const [visible, setVisible] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (visible) return
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [visible])

  const words = text.split(' ')

  return (
    <span
      ref={containerRef}
      className={`quote-reveal${visible ? ' quote-reveal--visible' : ''}`}
      aria-label={text}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="quote-reveal__mask" aria-hidden="true">
          <span
            className="quote-reveal__word"
            style={{ transitionDelay: `${index * 32}ms` }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </span>
  )
}
