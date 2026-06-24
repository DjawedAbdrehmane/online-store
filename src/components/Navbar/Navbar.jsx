import { useState, useCallback } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_LINKS, SITE_NAME } from '../../utils/constants';
import useCartStore, { selectCartItemCount } from '../../stores/useCartStore';
import useUIStore from '../../stores/useUIStore';
import { useMediaQuery, useScrollLock } from '../../hooks';
import styles from './Navbar.module.scss';

export default function Navbar() {
  const itemCount = useCartStore(selectCartItemCount);
  const openCartDrawer = useUIStore((s) => s.openCartDrawer);
  const isMobile = !useMediaQuery('(min-width: 768px)');
  const [mobileOpen, setMobileOpen] = useState(false);

  useScrollLock(mobileOpen);

  const toggleMobile = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation">
        {/* Left — Nav Links (Desktop) */}
        <div className={styles.left}>
          {!isMobile &&
            NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          {isMobile && (
            <button
              className={styles.hamburger}
              onClick={toggleMobile}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <span className={`${styles.bar} ${mobileOpen ? styles.open : ''}`} />
            </button>
          )}
        </div>

        {/* Center — Logo */}
        <Link to="/" className={styles.logo} onClick={closeMobile}>
          {SITE_NAME}
        </Link>

        {/* Right — Icons */}
        <div className={styles.right}>
          <Link to="/login" className={styles.iconBtn} aria-label="Account">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </Link>
          <button
            className={styles.iconBtn}
            onClick={openCartDrawer}
            aria-label={`Cart (${itemCount} items)`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {itemCount > 0 && (
              <span className={styles.badge}>{itemCount}</span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobile && mobileOpen && (
        <>
          <div className={styles.overlay} onClick={closeMobile} />
          <div className={styles.mobileMenu}>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `${styles.mobileLink} ${isActive ? styles.active : ''}`
                }
                onClick={closeMobile}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </>
      )}
    </header>
  );
}
