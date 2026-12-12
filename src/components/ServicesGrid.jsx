import PropTypes from 'prop-types';
import ServiceCard from './ServiceCard.jsx';
import services from '../data/services.js';

/**
 * Responsive grid of service cards: one column on phones, two on tablets and
 * three on desktops.
 *
 * @param {object} props
 * @param {number} [props.limit] Show only the first N services (e.g. on Home).
 */
export default function ServicesGrid({ limit }) {
  const visible = typeof limit === 'number' ? services.slice(0, limit) : services;

  return (
    <div className="row g-4">
      {visible.map((service) => (
        <div className="col-md-6 col-lg-4" key={service.id}>
          <ServiceCard {...service} />
        </div>
      ))}
    </div>
  );
}

ServicesGrid.propTypes = {
  limit: PropTypes.number,
};
