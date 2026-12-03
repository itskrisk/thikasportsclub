import { Link } from 'react-router-dom'
import newLogo from '../assets/Logo/NEWLOGO.png'
import { ROUTES } from '../routes'

const INFORMATION_ITEMS = [
  'Careers',
  'As Featured In',
  'Disclaimer',
  'Cookie Notice',
  'Manage Cookies',
  'Privacy Policy',
]

const CLUB_ITEMS = [
  'Golf',
  'Clubhouse',
  'Tennis & Health',
  'Timeline',
  'Sustainability',
  'Membership',
  'Foundation',
]

const CLUB_ROUTE_MAP: Record<string, string> = {
  Golf: ROUTES.golf,
  Clubhouse: ROUTES.clubhouse,
  'Tennis & Health': ROUTES.tennisHealth,
  Timeline: ROUTES.timeline,
  Membership: ROUTES.membership,
  Foundation: ROUTES.foundation,
}

interface FooterProps {
  onManageCookies: () => void
}

export function Footer({ onManageCookies }: FooterProps) {
  return (
    <footer id="footer" className="footer">
      <div className="footer__top">
        <div className="footer__columns">
          <div className="footer__col">
            <h3 className="footer__heading">Information</h3>
            <ul className="footer__list">
              {INFORMATION_ITEMS.map((item) => (
                <li key={item}>
                  {item === 'Manage Cookies' ? (
                    <button
                      type="button"
                      className="footer__link"
                      onClick={onManageCookies}
                    >
                      {item}
                    </button>
                  ) : (
                    <Link to="/#top" className="footer__link">
                      {item}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Thika Sports Club</h3>
            <ul className="footer__list">
              {CLUB_ITEMS.map((item) => (
                <li key={item}>
                  <Link
                    to={CLUB_ROUTE_MAP[item] ?? '/#top'}
                    className="footer__link"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__brand">
          <img
            src={newLogo}
            alt="Thika Sports Club"
            className="footer__logo"
          />
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__credit">
          Created by{' '}
          <a
            href="https://muncheez.co.ke/company/story"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__credit-link"
          >
            Muncheez Technologies Limited
          </a>
        </p>
        <p className="footer__copyright">&copy; 2026 Thika Sports Club</p>
      </div>
    </footer>
  )
}
