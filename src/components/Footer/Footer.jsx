import { Link } from 'react-router-dom';
import { SITE_NAME } from '../../utils/constants';
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              {SITE_NAME}
            </Link>
            <p className={styles.tagline}>
              Romantic His & Hers Bracelets for Lovers. Handcrafted with love,
              personalized for you.
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Shop</h4>
            <nav aria-label="Shop links">
              <Link to="/shop" className={styles.link}>All Products</Link>
              <Link to="/shop/omrum-bracelets" className={styles.link}>Ömrüm Bracelets</Link>
              <Link to="/shop/heart-charm" className={styles.link}>Heart Charm</Link>
              <Link to="/shop/name-engraved" className={styles.link}>Name Engraved</Link>
            </nav>
          </div>

          {/* Help */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Help</h4>
            <nav aria-label="Help links">
              <Link to="/contact" className={styles.link}>Contact Us</Link>
              <a href="#shipping" className={styles.link}>Shipping Info</a>
              <a href="#returns" className={styles.link}>Returns & Exchanges</a>
              <a href="#faq" className={styles.link}>FAQ</a>
            </nav>
          </div>

          {/* Connect */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Connect</h4>
            <div className={styles.socials}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={styles.socialIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className={styles.socialIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className={styles.socialIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" x2="12" y1="17" y2="22" />
                  <path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
