export const ROUTES = {
  home: '/',
  clubhouse: '/clubhouse',
  golf: '/golf',
  tennisHealth: '/tennis-health',
  timeline: '/timeline',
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
}
