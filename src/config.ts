// Everything you'd normally change lives here.

export const site = {
  name: 'TipHog',
  // Shown as the page title and in link previews.
  title: 'TipHog: tip tracker for delivery drivers',
  description:
    'The tip tracker for delivery drivers. Log every delivery, track your runs, and see what each shift actually paid.',

  // Shown under the name on the home page. Same as the app's welcome screen.
  tagline: 'Log your tips, track patterns, and earn smarter.',

  // App Store ID (the number in apps.apple.com/app/id123456789).
  // Leave null until the app is live: the badge becomes a "Coming soon" label
  // and the Smart App Banner is left out.
  appStoreId: null as string | null,
  priceLine: 'Free for iPhone · In-App Purchases',

  // Files in public/. Leave icon null to show a placeholder.
  icon: null as string | null, // e.g. '/icon.png'
  ogImage: null as string | null, // e.g. '/og-image.png' (1200x630)

  // Used everywhere, including the legal pages, and hidden from simple spam bots.
  supportEmail: 'support@example.com',
  owner: '[Your name or company]',
};

export const appStoreUrl = site.appStoreId ? `https://apps.apple.com/app/id${site.appStoreId}` : null;
