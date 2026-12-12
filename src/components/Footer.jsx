import { Link } from 'react-router-dom';
import { LOGO_SRC, NAV_LINKS, SITE } from '../config/site.js';

/** Site-wide footer with quick links, contact details and opening hours. */
export default function Footer() {
  return (
    <footer className="footer mt-5 pt-5 pb-4">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-6 col-lg-4">
            <div className="brand d-flex align-items-center gap-2 mb-2">
              <img src={LOGO_SRC} width="28" height="28" alt="" />
              <span>{SITE.name}</span>
            </div>
            <p className="text-opacity-75">Compassionate care powered by innovation. We're here 24/7.</p>
          </div>

          <nav className="col-md-6 col-lg-2" aria-label="Footer">
            <h6 className="text-white-50">Links</h6>
            <ul className="list-unstyled">
              {NAV_LINKS.map(({ to, label }) => (
                <li key={to}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="col-md-6 col-lg-3">
            <h6 className="text-white-50">Contact</h6>
            <address className="mb-0">
              <ul className="list-unstyled">
                <li>{SITE.address}</li>
                <li><a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></li>
                <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              </ul>
            </address>
          </div>

          <div className="col-md-6 col-lg-3">
            <h6 className="text-white-50">Hours</h6>
            <p>{SITE.hours}</p>
          </div>
        </div>

        <hr className="border-secondary border-opacity-25 my-4" />
        <div className="small d-flex justify-content-between">
          <span>&copy; {new Date().getFullYear()} {SITE.name}</span>
          <span>Built with React &amp; Bootstrap</span>
        </div>
      </div>
    </footer>
  );
}
