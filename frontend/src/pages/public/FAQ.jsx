import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BsQuestionCircleFill, 
  BsChevronDown, 
  BsChevronUp,
  BsShieldCheck, 
  BsGeoAltFill, 
  BsHeartPulseFill,
  BsHospital,
  BsTelephoneFill,
  BsEnvelopeFill,
  BsArrowRight
} from 'react-icons/bs';

const FAQ_CATEGORIES = [
  { id: 'all', label: 'All Questions' },
  { id: 'donation', label: 'Blood Donation & Eligibility' },
  { id: 'location', label: 'GPS Location & Privacy' },
  { id: 'requests', label: 'Emergency Blood Requests' },
  { id: 'security', label: 'Safety & Security' }
];

const FAQS = [
  {
    category: 'donation',
    question: 'Who is eligible to donate blood on Lifeline?',
    answer: 'Any healthy individual aged 18 to 65 years, weighing at least 45 kg, with a hemoglobin level of 12.5 g/dL or higher. Donors must be free from acute respiratory infections, untreated chronic illnesses, and must have had no major surgeries or tattoos in the preceding 6 months.'
  },
  {
    category: 'donation',
    question: 'How often can I donate whole blood?',
    answer: 'Medical standards recommend a minimum cooldown period of 90 days (3 months) between whole blood donations for male and female donors. This duration ensures complete restoration of erythrocyte and ferritin (iron) stores.'
  },
  {
    category: 'donation',
    question: 'Does donating blood hurt or make me weak?',
    answer: 'The actual donation process involves a brief needle prick and takes approximately 8–10 minutes. Most donors feel completely normal immediately afterward. Drinking ample water and having a light snack before donation ensures a smooth and energizing experience.'
  },
  {
    category: 'location',
    question: 'How does live GPS location tracking work?',
    answer: 'Donors have absolute manual control over location sharing. Using the HTML5 Browser Geolocation API, coordinates are only broadcast when you explicitly click "Enable Live Location". You can click "Stop Sharing Location" at any moment to instantly clear your coordinates from active matching.'
  },
  {
    category: 'location',
    question: 'Are my exact home or street coordinates displayed publicly?',
    answer: 'No. To strictly safeguard donor privacy, Lifeline rounds coordinates to an approximate general vicinity (~110m–500m precision) for public radar views. Your exact location and phone number are never revealed without authorized match acceptance.'
  },
  {
    category: 'location',
    question: 'Do location records automatically expire?',
    answer: 'Yes. Lifeline enforces an automated background reaper that invalidates and unsets location records if no GPS updates are received within 30 minutes, preventing stale or phantom dispatch alerts.'
  },
  {
    category: 'requests',
    question: 'How quickly will I be matched with donors in an emergency?',
    answer: 'Lifeline’s geospatial matching engine evaluates nearby compatible donors within a 5 km to 50 km radius immediately upon request submission. The average notification and response cycle across active cities is under 15 minutes.'
  },
  {
    category: 'requests',
    question: 'Can hospitals directly issue bulk or emergency requests?',
    answer: 'Yes. Accredited hospitals and blood bank administrators can register as institutional partners to post verified urgent requests, dispatch batch alerts to all compatible donors in their municipal radius, and manage transfusion cycles.'
  },
  {
    category: 'requests',
    question: 'What happens after a donor accepts my blood request?',
    answer: 'When a donor accepts, the request moves to ACCEPTED status and the donor completes an online health pre-screening. The requester and hospital coordination team can review the medical clearance declaration before finalizing donation timing.'
  },
  {
    category: 'security',
    question: 'How does Lifeline protect user personal and clinical data?',
    answer: 'All communications are protected using TLS encryption. User passwords are encrypted with bcrypt (salt rounds = 12), and authentication is strictly secured via JSON Web Tokens (JWT). Private medical declarations are strictly segregated and shielded.'
  },
  {
    category: 'security',
    question: 'Is Lifeline a paid blood service?',
    answer: 'Lifeline is 100% voluntary and non-commercial. Selling or purchasing human blood is strictly prohibited by law. Lifeline exists solely to connect altruistic voluntary donors directly with patients and licensed healthcare facilities.'
  }
];

const FAQ = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState(0);

  const filteredFaqs = selectedCategory === 'all'
    ? FAQS
    : FAQS.filter(f => f.category === selectedCategory);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="bg-light pb-5">
      {/* Header */}
      <section 
        className="py-5 text-white" 
        style={{ 
          background: 'linear-gradient(135deg, #101828 0%, #1E293B 55%, #991B1B 100%)' 
        }}
      >
        <div className="container py-4 text-center" style={{ maxWidth: '800px' }}>
          <span 
            className="badge rounded-pill px-3 py-1 mb-3 fw-bold small text-uppercase"
            style={{ background: 'rgba(220, 38, 38, 0.25)', border: '1px solid rgba(220, 38, 38, 0.4)', color: '#FCA5A5' }}
          >
            HELP CENTER &amp; CLINICAL GUIDANCE
          </span>
          <h1 className="display-5 fw-extrabold mb-3" style={{ letterSpacing: '-0.03em' }}>
            Frequently Asked Questions
          </h1>
          <p className="lead text-light text-opacity-80 mb-0 fs-6" style={{ lineHeight: '1.7' }}>
            Answers to common questions regarding voluntary blood donation, GPS privacy, emergency requests, and clinical safety standards.
          </p>
        </div>
      </section>

      {/* Main FAQ Container */}
      <div className="container py-5" style={{ maxWidth: '900px' }}>
        {/* Category Filter Pills */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`btn btn-sm rounded-pill px-3.5 py-1.5 fw-bold transition-all ${
                selectedCategory === cat.id
                  ? 'btn-blood shadow-xs'
                  : 'btn-outline-secondary bg-white text-dark border'
              }`}
              onClick={() => {
                setSelectedCategory(cat.id);
                setOpenIndex(0);
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="accordion-custom d-flex flex-column gap-3 mb-5">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className="bg-white rounded-3 border shadow-xs overflow-hidden transition-all"
                style={{ borderColor: isOpen ? '#DC2626' : '#E2E8F0' }}
              >
                <button
                  type="button"
                  className="w-100 p-3.5 px-4 bg-white border-0 text-start d-flex justify-content-between align-items-center gap-3"
                  onClick={() => toggleAccordion(idx)}
                  aria-expanded={isOpen}
                >
                  <span className={`fw-bold fs-6 ${isOpen ? 'text-danger' : 'text-dark'}`}>
                    {faq.question}
                  </span>
                  <span className="text-muted flex-shrink-0">
                    {isOpen ? <BsChevronUp size={16} /> : <BsChevronDown size={16} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="p-4 pt-1 text-secondary small border-top bg-light bg-opacity-25" style={{ lineHeight: '1.7' }}>
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact Support Banner */}
        <div className="bc-card p-4 p-md-5 bg-white rounded-4 border text-center shadow-xs">
          <div 
            className="rounded-circle p-3 bg-danger-subtle text-danger mx-auto d-inline-flex align-items-center justify-content-center mb-3"
            style={{ width: '56px', height: '56px' }}
          >
            <BsQuestionCircleFill size={26} />
          </div>
          <h4 className="fw-bold text-dark mb-2">Still Have Questions?</h4>
          <p className="text-muted small mb-4" style={{ maxWidth: '520px', margin: '0 auto' }}>
            Our clinical coordination team and support specialists are available 24/7 to assist with emergencies and inquiries.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link to="/contact" className="btn btn-blood btn-sm fw-bold px-4 py-2 rounded-pill shadow-xs">
              Contact Support
            </Link>
            <a href="tel:180012025663" className="btn btn-outline-danger btn-sm fw-bold px-4 py-2 rounded-pill bg-white">
              <BsTelephoneFill className="me-1.5" /> Call Toll-Free Emergency Hotline
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;

