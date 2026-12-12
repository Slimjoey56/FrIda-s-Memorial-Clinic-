import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import ServicesGrid from '../components/ServicesGrid.jsx';

/** Number of service cards previewed on the home page. */
const SERVICES_PREVIEW_COUNT = 6;

/** Landing page: hero banner, services preview and an appointment prompt. */
export default function Home() {
  return (
    <main>
      <Hero />

      <section className="py-5" aria-labelledby="services-heading">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-3">
            <div>
              <h2 id="services-heading" className="section-title">Our Services</h2>
              <p className="text-secondary mb-0">Integrated care across key specialties.</p>
            </div>
            <Link to="/services" className="btn btn-outline-primary">See all</Link>
          </div>
          <ServicesGrid limit={SERVICES_PREVIEW_COUNT} />
        </div>
      </section>

      <section className="py-5 bg-white" aria-labelledby="book-heading">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-8" data-aos="fade-right">
              <h3 id="book-heading" className="mb-2">Need an appointment?</h3>
              <p className="text-secondary mb-0">
                Call our front desk or use the contact form to request a slot. Emergencies are prioritized.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end" data-aos="fade-left">
              <Link to="/contact" className="btn btn-primary btn-lg">Request now</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
