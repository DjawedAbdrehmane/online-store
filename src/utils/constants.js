// ============================================
// Application Constants
// ============================================

export const SITE_NAME = 'Ömrüm';
export const SITE_TAGLINE = 'Romantic His & Hers Bracelets for Lovers';
export const SITE_DESCRIPTION = 'Discover personalized couple bracelets crafted with love. Ömrüm offers matching His & Hers bracelets with name engraving, heart charms, and rose gold designs.';

export const CURRENCY = 'USD';
export const CURRENCY_SYMBOL = '$';

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'Contact', path: '/contact' },
];

export const ANNOUNCEMENT_TEXT = 'Free Shipping on Orders Over $50 💕 | Engrave Your Names for Free';

export const BREAKPOINTS = {
  sm: 576,
  md: 768,
  lg: 1024,
  xl: 1280,
  xxl: 1440,
};

export const HERO_AUTOPLAY_INTERVAL = 5000; // ms

export const CART_STORAGE_KEY = 'omrum-cart';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
