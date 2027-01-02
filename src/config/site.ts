// Replace only verified business contact details. Empty entries intentionally stay disabled.
export const siteConfig = {
  name: 'ASTRA TECH',
  slogan: 'Technology Beyond Limits.',
  location: 'Khujand, Tajikistan',
  // Set these to real, publicly authorized contact details before launch:
  contacts: { telegram: '', whatsapp: '', instagram: '', email: '' },
  // Optional HTTPS endpoint accepting POST JSON and returning { ok: true } only after receipt.
  // Leave empty until a real server-side submission service is configured and tested.
  formEndpoint: '',
}
export const routes = ['/', '/demo/fashion/', '/demo/restaurant/', '/demo/luxury/'] as const
