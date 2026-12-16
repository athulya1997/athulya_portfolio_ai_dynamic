import React from 'react';
import MagneticButton from './MagneticButton';

export default function Footer({ profile, footerLinks, onOpenAdmin }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-gradient-divider" aria-hidden="true" />

      <div className="container">
        <div className="footer-top-row">
          <div className="footer-logo">
            <a href="#top" aria-label={profile.heroName}>
              <img src={profile.footerLogo} alt={profile.heroName} />
            </a>
          </div>

          <ul className="footer-links">
            {footerLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <MagneticButton
            as="button"
            type="button"
            onClick={scrollToTop}
            className="footer-back-top"
            aria-label="Back to top"
          >
            <span>Top</span>
            <i className="fa-solid fa-arrow-up" aria-hidden="true" />
          </MagneticButton>
        </div>

        <div className="footer-bottom-row">
          <div className="footer-copy-group">
            <p className="footer-copy">{profile.footerCopyright}</p>
            <a
              href="#/admin"
              onClick={(e) => {
                if (onOpenAdmin) {
                  e.preventDefault();
                  onOpenAdmin();
                }
              }}
              className="footer-admin-link"
            >
              <i className="fa-solid fa-shield-halved" aria-hidden="true" />
              <span>Admin</span>
            </a>
          </div>

          <div className="social-circles">
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle"
                aria-label="LinkedIn"
              >
                <i className="fa-brands fa-linkedin" />
              </a>
            )}
            {profile.whatsappUrl && (
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle"
                aria-label="WhatsApp"
              >
                <i className="fa-brands fa-whatsapp" />
              </a>
            )}
            <a
              href={profile.behanceUrl || undefined}
              target={profile.behanceUrl ? '_blank' : undefined}
              rel={profile.behanceUrl ? 'noopener noreferrer' : undefined}
              className="social-circle"
              aria-label="Behance"
            >
              <i className="fa-brands fa-behance" />
            </a>
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle"
                aria-label="GitHub"
              >
                <i className="fa-brands fa-github" />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
