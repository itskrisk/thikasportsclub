import { Link } from 'react-router-dom'
import { ROUTES } from '../routes'

export function NotFoundPage() {
  return (
    <section className="not-found" aria-labelledby="not-found-heading">
      <div className="not-found__inner">
        <p className="not-found__eyebrow">Page Not Found</p>
        <h1 id="not-found-heading" className="not-found__heading">
          Return to the Fairways
        </h1>
        <p className="not-found__body">
          The page you requested could not be found. Return to the Thika Sports
          Club homepage to continue exploring the Club.
        </p>
        <Link to={ROUTES.home} className="split__cta">
          Back to Homepage
        </Link>
      </div>
    </section>
  )
}
