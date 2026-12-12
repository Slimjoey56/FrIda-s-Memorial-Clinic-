import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { BsCheckCircleFill, BsTelephone } from 'react-icons/bs';
import './ServiceCard.css';

/** Benefits listed in every department's detail modal. */
const FEATURES = [
  'Professional consultation',
  '24/7 support availability',
  'Follow-up services',
  'Certified specialists',
  'Modern equipment',
  'Comprehensive reports',
];

/**
 * Locks page scrolling while `active` is true, then restores the exact scroll
 * position. Setting `position: fixed` on <body> is the most reliable way to stop
 * background scrolling on iOS Safari, but it jumps the page to the top, so the
 * offset is saved and re-applied on cleanup.
 */
function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined;

    const scrollY = window.scrollY;
    const { body, documentElement } = document;
    Object.assign(body.style, { position: 'fixed', top: `-${scrollY}px`, width: '100%', overflow: 'hidden' });
    documentElement.style.overflow = 'hidden';

    return () => {
      Object.assign(body.style, { position: '', top: '', width: '', overflow: '' });
      documentElement.style.overflow = '';
      window.scrollTo(0, scrollY);
    };
  }, [active]);
}

/**
 * Card summarising one department. "Read more" opens an accessible full-screen
 * modal with details and a call to action.
 */
export default function ServiceCard({ id, title, desc, img, details }) {
  const [isOpen, setIsOpen] = useState(false);
  const titleId = `service-${id}-title`;

  useScrollLock(isOpen);

  // Close the modal on Escape, matching standard dialog behaviour.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Clicks on the dimmed backdrop close the modal; clicks inside it don't.
  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) setIsOpen(false);
  };

  return (
    <>
      <div id={id} className="card service-card h-100" data-aos="fade-up">
        <img src={img} alt="" className="thumb" loading="lazy" />
        <div className="card-body">
          <h5 className="card-title mb-2">{title}</h5>
          <p className="card-text text-secondary">{desc}</p>
          {/* A button, not a link: it opens a dialog rather than navigating. */}
          <button
            type="button"
            className="btn btn-link p-0 stretched-link text-primary text-decoration-none"
            onClick={() => setIsOpen(true)}
            aria-haspopup="dialog"
          >
            Read more <span aria-hidden="true">→</span>
            <span className="visually-hidden"> about {title}</span>
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          className="modal-overlay"
          onClick={handleOverlayClick}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <div className="modal-container">
            <button
              className="modal-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close"
              type="button"
              autoFocus
            >
              ✕
            </button>

            <div className="modal-content-wrapper">
              <div className="modal-content">
                <div className="modal-image-container">
                  <img src={img} alt="" className="modal-image" />
                  <div className="modal-image-overlay" />
                </div>

                <h2 id={titleId} className="modal-title">{title}</h2>
                <p className="modal-description">{desc}</p>

                {details && (
                  <div className="modal-details">
                    <h5 className="modal-section-title">Detailed Information</h5>
                    <p className="modal-details-text">{details}</p>
                  </div>
                )}

                <div className="features-section">
                  <h5 className="modal-section-title">Key Features &amp; Benefits</h5>
                  <ul className="features-grid list-unstyled">
                    {FEATURES.map((feature) => (
                      <li key={feature} className="feature-item">
                        <BsCheckCircleFill className="feature-icon" aria-hidden="true" />
                        <p className="feature-text">{feature}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="contact-section">
                  <div className="contact-content">
                    <div className="contact-info">
                      <h6>Ready to get started?</h6>
                      <p>Contact us today to schedule your appointment</p>
                    </div>
                    <Link to="/contact" className="contact-btn" onClick={() => setIsOpen(false)}>
                      <BsTelephone aria-hidden="true" />
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

ServiceCard.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
  img: PropTypes.string.isRequired,
  details: PropTypes.string,
};
