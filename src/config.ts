// Everything you'd normally change lives here.

export const site = {
  name: 'TipHog',
  // Shown as the page title and in link previews.
  title: 'TipHog: tip tracker for delivery drivers',
  description:
    'The tip tracker for delivery drivers. Log every delivery, track your runs, and see what each shift actually paid.',

  // App Store ID (the number in apps.apple.com/app/id123456789).
  // Leave null until the app is live: the badge becomes a "Coming soon" label
  // and the Smart App Banner is left out.
  appStoreId: null as string | null,
  priceLine: 'Free for iPhone · In-App Purchases',

  // Files in public/. Leave icon null to show a placeholder.
  icon: null as string | null, // e.g. '/icon.png'
  ogImage: null as string | null, // e.g. '/og-image.png' (1200x630)
  // Plain screenshots, first one is shown in front. Empty shows placeholders.
  screenshots: [] as string[], // e.g. ['/screenshots/shift.png', '/screenshots/stats.png', '/screenshots/route.png']

  // Rating line. Leave null until there are enough ratings to be worth showing.
  rating: null as { value: number; count: number } | null,

  showFeatures: false,
  features: [
    { icon: 'cash', title: 'Log tips in seconds', body: 'Cash and card, per delivery.' },
    { icon: 'pin', title: 'Runs and miles, automatic', body: 'Tracked from the moment you leave the store.' },
    { icon: 'chart', title: 'Your real hourly', body: 'Wages, overtime, mileage pay, and tips together.' },
  ],

  supportEmail: 'support@example.com',
  owner: '[Your name or company]',
};

export const appStoreUrl = site.appStoreId ? `https://apps.apple.com/app/id${site.appStoreId}` : null;
