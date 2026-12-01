import { useEffect, useState } from 'react'
import newLogo from '../assets/Logo/NEWLOGO.png'

export function PageLoader() {
  const [fading, setFading] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true)
    }, 1050)

    const removeTimer = window.setTimeout(() => {
      setDone(true)
    }, 1650)

    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(removeTimer)
    }
  }, [])

  if (done) return null

  return (
    <div
      className={`loader${fading ? ' loader--hidden' : ''}`}
      role="status"
      aria-label="Loading Thika Sports Club"
    >
      <img
        src={newLogo}
        alt="Thika Sports Club"
        className="loader__logo"
      />
    </div>
  )
}
