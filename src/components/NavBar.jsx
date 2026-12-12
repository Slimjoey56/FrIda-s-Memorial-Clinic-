import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LOGO_SRC, NAV_LINKS, SITE } from '../config/site.js';

/** Bootstrap's `lg` breakpoint, below which the menu collapses. */
const MOBILE_BREAKPOINT_PX = 992;

/**
 * Fixed navigation bar with a collapsible menu on mobile.
 *
 * The collapse state is managed in React rather than through Bootstrap's
 * JavaScript plugin, so the menu closes reliably after navigation and when the
 * user taps outside it.
 */
export default function NavBar() {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  // Close the mobile menu after every route change.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // While the menu is open, close it when the user clicks anywhere outside it.
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen]);

  const closeOnMobile = () => {
    if (window.innerWidth < MOBILE_BREAKPOINT_PX) setIsOpen(false);
  };

  const linkClass = ({ isActive }) =>
    `nav-link px-3 py-2 rounded-2 ${isActive ? 'text-primary fw-semibold' : ''}`;

  return (
    <nav ref={navRef} className="navbar navbar-expand-lg bg-white shadow-sm site-navbar">
      <div className="container-fluid px-3 px-md-4">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src={LOGO_SRC} width="26" height="26" alt="" />
          <span className="fw-bold text-primary d-none d-sm-inline">{SITE.name}</span>
          <span className="fw-bold text-primary d-inline d-sm-none">{SITE.shortName}</span>
        </Link>

        <button
          className={`navbar-toggler border-0 p-1 ${isOpen ? '' : 'collapsed'}`}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-controls="main-nav"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div id="main-nav" className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-1">
            {NAV_LINKS.map(({ to, label }) => (
              <li className="nav-item" key={to}>
                {/* `end` stops "/" from also matching every other route. */}
                <NavLink className={linkClass} to={to} end={to === '/'} onClick={closeOnMobile}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="ms-lg-3 mt-2 mt-lg-0">
            <Link to="/contact" className="btn btn-primary btn-sm w-100 book-button" onClick={closeOnMobile}>
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
