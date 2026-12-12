/**
 * Clinic-wide contact details and navigation, kept in one module so the top
 * bar, navbar, footer and contact page never drift out of sync.
 *
 * The clinic is fictional; the phone number and the reserved ".example" email
 * domain are placeholders.
 */
export const SITE = {
  name: 'Frida Memorial Clinic',
  shortName: 'Frida Memorial',
  address: 'Km 1, Health Avenue, Kumasi',
  phoneDisplay: '+233 00 000 0000',
  phoneHref: 'tel:+233000000000',
  email: 'info@fridamemorial.example',
  hours: 'Open 24 hours • Emergency ready',
};

/** Top-level pages shown in the navbar and footer, in display order. */
export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

/**
 * Logo path that works both locally ("/") and on GitHub Pages, where the site
 * is served from a sub-folder. Vite injects BASE_URL at build time.
 */
export const LOGO_SRC = `${import.meta.env.BASE_URL}logo.svg`;
