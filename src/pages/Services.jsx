import ServicesGrid from '../components/ServicesGrid.jsx';

/** Full list of clinic departments. */
export default function Services() {
  return (
    <main className="page">
      <div className="container">
        <header className="mb-4">
          <h1 className="section-title">All Services</h1>
          <p className="text-secondary">From primary care to surgical subspecialties, explore what we offer.</p>
        </header>
        <ServicesGrid />
      </div>
    </main>
  );
}
