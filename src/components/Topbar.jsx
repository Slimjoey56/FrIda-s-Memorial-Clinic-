import { BsTelephone, BsEnvelope } from 'react-icons/bs';
import { SITE } from '../config/site.js';

/** Thin strip above the navbar with quick-contact details. */
export default function Topbar() {
  return (
    <div className="topbar py-2">
      <div className="container d-flex flex-wrap gap-3 justify-content-between align-items-center">
        <div className="d-flex gap-4 small">
          <span className="d-flex align-items-center gap-2">
            <BsTelephone aria-hidden="true" />
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
          </span>
          {/* The email is hidden on small screens to keep the bar on one line. */}
          <span className="d-none d-md-flex align-items-center gap-2">
            <BsEnvelope aria-hidden="true" />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </span>
        </div>
        <div className="small">Open 24/7 • Emergency Care Available</div>
      </div>
    </div>
  );
}
