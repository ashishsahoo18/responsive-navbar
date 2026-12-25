import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Navbar({ onCreateAccount }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const handleToggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLinkClick = (label) => {
    setActiveLink(label);
    setIsMenuOpen(false);
  };

  const handleCreateAccountClick = () => {
    setIsMenuOpen(false);
    if (onCreateAccount) {
      onCreateAccount();
    }
  };

  return (
    <header className={`navbar-header ${isMenuOpen ? 'is-open' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-top-row">
          <a
            href="#home"
            className="navbar-logo"
            aria-label="VerdantFlow Home"
            onClick={() => handleLinkClick('Home')}
          >
            <span className="logo-mark" aria-hidden="true">
              <svg
                width="28"
                height="28"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect className="logo-bg" width="36" height="36" rx="9" />
                <path
                  className="logo-leaf"
                  d="M10 18.5C10 13.8056 13.8056 10 18.5 10H26V17.5C26 22.1944 22.1944 26 17.5 26H10V18.5Z"
                />
                <circle className="logo-dot" cx="18" cy="18" r="3.2" />
              </svg>
            </span>
            <span className="logo-text">VerdantFlow</span>
          </a>

          <button
            type="button"
            className="navbar-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={handleToggleMenu}
          >
            {isMenuOpen ? (
              <svg
                className="toggle-icon toggle-icon-close"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                className="toggle-icon toggle-icon-menu"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>

        <nav
          id="primary-navigation"
          className={`navbar-nav ${isMenuOpen ? 'is-open' : ''}`}
          aria-label="Primary navigation"
        >
          <div className="navbar-mobile-top">
            <a
              href="#home"
              className="navbar-logo navbar-logo-overlay"
              aria-label="VerdantFlow Home"
              onClick={() => handleLinkClick('Home')}
            >
              <span className="logo-mark" aria-hidden="true">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 36 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="36" height="36" rx="9" fill="#FFFFFF" />
                  <path
                    d="M10 18.5C10 13.8056 13.8056 10 18.5 10H26V17.5C26 22.1944 22.1944 26 17.5 26H10V18.5Z"
                    fill="#16A34A"
                  />
                  <circle cx="18" cy="18" r="3.2" fill="#FFFFFF" />
                </svg>
              </span>
              <span className="logo-text">VerdantFlow</span>
            </a>

            <button
              type="button"
              className="navbar-overlay-close"
              aria-label="Close navigation menu"
              onClick={handleCloseMenu}
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <ul className="navbar-links">
            {NAV_LINKS.map((link) => (
              <li key={link.label} className="navbar-item">
                <a
                  href={link.href}
                  className={`navbar-link ${activeLink === link.label ? 'is-active' : ''}`}
                  aria-current={activeLink === link.label ? 'page' : undefined}
                  onClick={() => handleLinkClick(link.label)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <a
              href="#create-account"
              className="btn-create-account"
              onClick={handleCreateAccountClick}
            >
              Create Account
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
