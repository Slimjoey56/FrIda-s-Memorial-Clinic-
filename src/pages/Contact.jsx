import { useState } from 'react';
import { SITE } from '../config/site.js';

const EMPTY_FORM = { name: '', phone: '', email: '', message: '' };

/**
 * Contact page with an appointment request form and the clinic's details.
 *
 * The form is controlled and validated in the browser. There is no backend yet,
 * so a successful submission shows a confirmation and clears the form; wiring it
 * to a form service (such as Formspree) only means replacing `handleSubmit`.
 */
export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);

  // A single change handler serves every field, keyed by the input's `name`.
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Native `required` / `type="email"` validation has already run by this point.
    setSubmitted(true);
    setForm(EMPTY_FORM);
  };

  return (
    <main className="page">
      <div className="container">
        <header className="mb-4">
          <h1 className="section-title">Contact Us</h1>
          <p className="text-secondary">We typically respond within one business day.</p>
        </header>

        <div className="row g-4">
          <div className="col-lg-6" data-aos="fade-up">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h2 className="h5">Send a message</h2>

                {submitted && (
                  <div className="alert alert-success" role="status">
                    Thank you. Your message has been received and our team will be in touch shortly.
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="contact-name" className="form-label">Full name</label>
                      <input id="contact-name" name="name" type="text" className="form-control"
                        autoComplete="name" value={form.name} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="contact-phone" className="form-label">Phone <span className="text-secondary">(optional)</span></label>
                      <input id="contact-phone" name="phone" type="tel" className="form-control"
                        autoComplete="tel" value={form.phone} onChange={handleChange} />
                    </div>
                    <div className="col-12">
                      <label htmlFor="contact-email" className="form-label">Email</label>
                      <input id="contact-email" name="email" type="email" className="form-control"
                        autoComplete="email" value={form.email} onChange={handleChange} required />
                    </div>
                    <div className="col-12">
                      <label htmlFor="contact-message" className="form-label">Message</label>
                      <textarea id="contact-message" name="message" rows="5" className="form-control"
                        value={form.message} onChange={handleChange} required />
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn btn-primary">Send</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="150">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h2 className="h5">Visit us</h2>
                <address>
                  <p className="mb-2">{SITE.address}</p>
                  <p className="mb-2"><a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></p>
                  <p className="mb-3"><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
                </address>
                <div className="ratio ratio-16x9">
                  <iframe
                    title="Map showing the clinic's location in Kumasi"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://www.google.com/maps?q=Kumasi&output=embed"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
