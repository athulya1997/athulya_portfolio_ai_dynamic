import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import MagneticButton from './MagneticButton';

export default function Header({
  profile,
  navLinks,
  drawerOpen,
  onOpenDrawer,
  onCloseDrawer,
  theme = 'dark',
  onToggleTheme,
  scrollProgress = 0,
  activeNav = '#top',
}) {
  const ctaUrl = profile.whatsappUrl || '#contact';
  const isDark = theme === 'dark';
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <header className={`site-header ${scrollProgress > 0.006 ? 'is-scrolled' : ''}`}>
        <div className="header-floating-bar">
          <div className="header-logo-col">
            <a href="#top" className="header-logo" aria-label={profile.heroName}>
              <img src={profile.headerLogo} alt={profile.heroName} />
            </a>
          </div>

          <nav className="header-nav" aria-label="Primary Navigation">
            <ul>
              {navLinks.map((item) => {
                const isActive = activeNav === item.href;
                return (
                  <li key={item.href}>
                    <a href={item.href} className={`nav-link-item ${isActive ? 'active' : ''}`}>
                      {isActive && (
                        <motion.span
                          layoutId="activeNavPill"
                          className="nav-active-pill"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 360, damping: 30 }
                          }
                          aria-hidden="true"
                        />
                      )}
                      <span className="nav-link-text">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-cta-col">
            <div className="header-cta-group">
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <span className="theme-toggle-icon">
                  <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`} />
                </span>
                <span className="theme-toggle-label">{isDark ? 'Light' : 'Dark'}</span>
              </button>

              <MagneticButton
                as="a"
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient-border header-hire-btn"
              >
                <span>Hire Me</span>
                <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
              </MagneticButton>
            </div>

            <div className="header-mobile-actions">
              <button
                type="button"
                className="theme-toggle-btn theme-toggle-mobile"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <span className="theme-toggle-icon">
                  <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`} />
                </span>
              </button>

              <button
                type="button"
                className="hamburger-btn"
                onClick={onOpenDrawer}
                aria-label="open-menu"
                aria-expanded={drawerOpen}
              >
                <i className="fa-solid fa-bars" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={onCloseDrawer}
            />

            <motion.aside
              className="mobile-drawer"
              aria-label="Mobile Menu"
              initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            >
              <div className="mobile-drawer-top">
                <a href="#top" onClick={onCloseDrawer} aria-label="Home Link">
                  <img src={profile.mobileMenuLogo} alt={profile.heroName} />
                </a>
                <button
                  type="button"
                  className="drawer-close"
                  onClick={onCloseDrawer}
                  aria-label="close-menu"
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation">
                <ul>
                  {navLinks.map((item, idx) => (
                    <motion.li
                      key={item.href}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + idx * 0.04, duration: 0.3 }}
                    >
                      <a
                        href={item.href}
                        onClick={onCloseDrawer}
                        className={activeNav === item.href ? 'active' : ''}
                      >
                        <span>{item.label}</span>
                        <i className="fa-solid fa-chevron-right" aria-hidden="true" />
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="mobile-drawer-footer">
                <a
                  href={ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onCloseDrawer}
                  className="btn-gradient-border mobile-hire-btn"
                >
                  <span>Hire Me</span>
                  <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  className="theme-toggle-btn"
                  onClick={onToggleTheme}
                  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  <span className="theme-toggle-icon">
                    <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`} />
                  </span>
                  <span className="theme-toggle-label">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
