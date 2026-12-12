/**
 * Clinic departments shown on the Home and Services pages.
 *
 * Content lives here rather than in JSX so departments can be added or edited
 * without touching any component. Each entry is rendered by <ServiceCard />.
 *
 * @typedef {object} Service
 * @property {string} id     Stable key, also used as an anchor id.
 * @property {string} title
 * @property {string} desc   One-sentence summary shown on the card.
 * @property {string} img    Image URL (Unsplash, resized through query params).
 * @property {string} [details] Optional longer text shown in the detail modal.
 */

/** @type {Service[]} */
const services = [
  {
    id: 'gen-med',
    title: 'General / Family Medicine',
    desc: 'Primary care, preventive medicine, chronic disease management for all ages.',
    img: 'https://images.unsplash.com/photo-1580281657527-47ad3f5f0ae4?q=80&w=1200&auto=format&fit=crop',
    details: 'Routine check-ups, vaccinations, screening and long-term care plans for conditions such as hypertension and diabetes.',
  },
  {
    id: 'pediatrics',
    title: 'Pediatrics',
    desc: 'Comprehensive child health including newborn, vaccination, and subspecialty referrals.',
    img: 'https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1200&auto=format&fit=crop',
    details: 'Newborn care, growth and development checks, childhood immunisations and referrals to paediatric specialists.',
  },
  {
    id: 'surgery',
    title: 'Surgery',
    desc: 'General, orthopedics, urology, plastics, neurosurgery with modern theatres.',
    img: 'https://images.unsplash.com/photo-1581594693700-8af0aedc948d?q=80&w=1200&auto=format&fit=crop',
    details: 'Planned and emergency procedures with pre-operative assessment, modern theatres and post-operative follow-up.',
  },
  {
    id: 'internal',
    title: 'Internal Medicine',
    desc: 'Cardio, GI, neuro & renal evaluations with evidence-based protocols.',
    img: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?q=80&w=1200&auto=format&fit=crop',
    details: 'Diagnosis and management of complex adult conditions affecting the heart, digestive system, nervous system and kidneys.',
  },
  {
    id: 'imaging',
    title: 'Ultrasound & Imaging',
    desc: 'On-demand ultrasound including obstetric 3D/4D and vascular studies.',
    img: 'https://images.unsplash.com/photo-1583912267550-99f92a0b5813?q=80&w=1200&auto=format&fit=crop',
    details: 'General, obstetric (including 3D/4D) and vascular ultrasound, with reports shared directly with your doctor.',
  },
  {
    id: 'pharmacy',
    title: '24/7 Pharmacy',
    desc: 'Licensed pharmacists, medication counseling, and round-the-clock dispensing.',
    img: 'https://images.unsplash.com/photo-1586015555751-63bb77f4329f?q=80&w=1200&auto=format&fit=crop',
    details: 'Prescriptions filled at any hour, with pharmacists available to explain doses, side effects and interactions.',
  },
];

export default services;
