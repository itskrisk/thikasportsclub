import { Link } from 'react-router-dom'
import newLogo from '../assets/Logo/NEWLOGO.png'
import { ROUTES } from '../routes'

interface FooterItem {
  label: string
  to?: string
  isButton?: boolean
  comingSoon?: boolean
}

const INFORMATION_ITEMS: FooterItem[] = [
  { label: 'Careers', comingSoon: true },
  { label: 'As Featured In', comingSoon: true },
  { label: 'Disclaimer', to: ROUTES.disclaimer },
  { label: 'Cookie Notice', to: ROUTES.cookieNotice },
  { label: 'Manage Cookies', isButton: true },
  { label: 'Privacy Policy', to: ROUTES.privacyPolicy },
]

const CLUB_ITEMS: FooterItem[] = [
  { label: 'Golf', to: ROUTES.golf },
  { label: 'Clubhouse', to: ROUTES.clubhouse },
  { label: 'Tennis & Health', to: ROUTES.tennisHealth },
  { label: 'Timeline', to: ROUTES.timeline },
  { label: 'Sustainability', comingSoon: true },
  { label: 'Membership', to: ROUTES.membership },
  { label: 'Foundation', comingSoon: true },
]

interface FooterProps {
  onManageCookies: () => void
}

function FooterList({
  items,
  onManageCookies,
}: {
  items: FooterItem[]
  onManageCookies: () => void
}) {
  return (
    <ul className="footer__list">
      {items.map((item) => (
        <li key={item.label}>
          {item.isButton ? (
            <button
              type="button"
              className="footer__link"
              onClick={onManageCookies}
            >
              {item.label}
            </button>
          ) : item.comingSoon ? (
            <span className="footer__link footer__link--soon">
              {item.label}
              <span className="footer__soon">Coming soon</span>
            </span>
          ) : (
            <Link to={item.to ?? ROUTES.home} className="footer__link">
              {item.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  )
}

export function Footer({ onManageCookies }: FooterProps) {
  return (
    <footer id="footer" className="footer">
      <div className="footer__top">
        <div className="footer__columns">
          <div className="footer__col">
            <h3 className="footer__heading">Information</h3>
            <FooterList
              items={INFORMATION_ITEMS}
              onManageCookies={onManageCookies}
            />
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Thika Sports Club</h3>
            <FooterList
              items={CLUB_ITEMS}
              onManageCookies={onManageCookies}
            />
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
