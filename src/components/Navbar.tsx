import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import tspLogo from '../assets/Logo/LOGO 3.png'
import newLogo from '../assets/Logo/NEWLOGO.png'
import { ROUTES } from '../routes'

interface NavbarProps {
  onOpenLogin: () => void
}

const MOBILE_MENU_LINKS = [
  { label: 'Membership', to: ROUTES.membership },
  { label: 'Careers', to: ROUTES.careers },
  { label: 'Foundation', to: ROUTES.foundation },
]

export function Navbar({ onOpenLogin }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <header className="navbar">
        <div className="navbar__left">
          <button
            type="button"
            className="navbar__login"
            onClick={onOpenLogin}
          >
            Membership Login
          </button>

          <button
            type="button"
            className="navbar__hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            <svg
              width="22"
              height="16"
              viewBox="0 0 22 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="1" y1="2" x2="21" y2="2" />
              <line x1="1" y1="8" x2="21" y2="8" />
              <line x1="1" y1="14" x2="21" y2="14" />
            </svg>
          </button>
        </div>

        <div className="navbar__center">
          <Link
            to={ROUTES.home}
            className="navbar__brand"
            aria-label="Thika Sports Club"
            title="Thika Sports Club"
          >
            <img
              src={tspLogo}
              alt="Thika Sports Club emblem"
              className="navbar__logo"
            />
            <span className="navbar__brand-text">Thika Sports Club</span>
            <span className="navbar__brand-sub">Golf</span>
          </Link>
        </div>

        <div className="navbar__right">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__social"
            aria-label="Thika Sports Club on Instagram"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </div>
      </header>

      {menuOpen && (
        <div
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <button
            type="button"
            className="mobile-menu__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="4" y1="4" x2="20" y2="20" />
              <line x1="20" y1="4" x2="4" y2="20" />
            </svg>
          </button>

          <nav className="mobile-menu__nav" aria-label="Mobile navigation">
            {MOBILE_MENU_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="mobile-menu__link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <img
            src={newLogo}
            alt="Thika Sports Club"
            className="mobile-menu__logo"
          />
        </div>
      )}
    </>
  )
}
