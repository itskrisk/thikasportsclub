export const ROUTES = {
  home: '/',
  clubhouse: '/clubhouse',
  golf: '/golf',
  tennisHealth: '/tennis-health',
  timeline: '/timeline',
  privacyPolicy: '/privacy-policy',
  cookieNotice: '/cookie-notice',
  disclaimer: '/disclaimer',
  membership: '/#membership',
  foundation: '/#foundation',
  careers: '/#footer',
} as const

export const ROUTE_META: Record<string, { title: string; description: string }> = {
  [ROUTES.home]: {
    title: 'Thika Sports Club',
    description:
      'Live the legacy. Founded in 1922, Thika Sports Club offers championship golf, tennis, squash, lawn bowls, and private club life.',
  },
  [ROUTES.clubhouse]: {
    title: 'The Clubhouse | Thika Sports Club',
    description:
      'Explore the Alpine Clubhouse, honours boards, guest suites, lounge, and culinary craftsmanship at Thika Sports Club.',
  },
  [ROUTES.golf]: {
    title: 'Championship Golf | Thika Sports Club',
    description:
      'Discover our 18-hole par-72 championship golf course, practice academy, storied tournaments, and golfing heritage.',
  },
  [ROUTES.tennisHealth]: {
    title: 'Tennis & Health | Thika Sports Club',
    description:
      'Explore tennis, squash, lawn bowls, gym and studio, swimming, and family wellness at Thika Sports Club.',
  },
  [ROUTES.timeline]: {
    title: 'Our Timeline | Thika Sports Club',
    description:
      'Take a scroll through more than a century of Thika Sports Club history, from 1922 to the present day.',
  },
  [ROUTES.privacyPolicy]: {
    title: 'Privacy Policy | Thika Sports Club',
    description:
      'How Thika Sports Club collects, protects, and manages personal data and member privacy.',
  },
  [ROUTES.cookieNotice]: {
    title: 'Cookie Notice | Thika Sports Club',
    description:
      'Details on the essential, preference, analytics, and marketing cookies used by Thika Sports Club.',
  },
  [ROUTES.disclaimer]: {
    title: 'Disclaimer | Thika Sports Club',
    description:
      'Website terms of use, accuracy notice, and legal disclaimer for Thika Sports Club.',
  },
}
