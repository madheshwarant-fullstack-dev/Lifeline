import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BsPersonPlusFill, 
  BsBroadcastPin, 
  BsHeartPulseFill, 
  BsHospital, 
  BsCheckCircleFill, 
  BsClockHistory, 
  BsShieldCheck, 
  BsAwardFill,
  BsSearch,
  BsDropletFill,
  BsGeoAltFill,
  BsCheckLg,
  BsArrowRight,
  BsClipboard2PulseFill,
  BsExclamationTriangleFill
} from 'react-icons/bs';

const DONOR_STEPS = [
  {
    step: '01',
    title: 'Register & Verify Account',
    description: 'Sign up securely in 60 seconds with your blood group, contact details, and location. Your personal identity is authenticated with strict privacy controls.',
    icon: <BsPersonPlusFill size={22} className="text-danger" />,
    badge: 'Step 1'
  },
  {
    step: '02',
    title: 'Enable Live GPS Radar (Optional)',
    description: 'Turn on real-time location sharing whenever you are available. Your coordinates are encrypted, auto-expire every 30 minutes, and can be stopped at any instant.',
    icon: <BsBroadcastPin size={22} className="text-danger" />,
    badge: 'Step 2'
  },
  {
    step: '03',
    title: 'Receive Instant Emergency Match',
    description: 'When a nearby patient or hospital urgently requires your blood group within 5–50 km, you receive an immediate alert with distance and hospital details.',
    icon: <BsHeartPulseFill size={22} className="text-danger" />,
    badge: 'Step 3'
  },
  {
    step: '04',
    title: 'Accept & Complete Medical Screening',
    description: 'Accept the request and submit a standard pre-donation digital health declaration covering recent health, medications, and clinical safety prerequisites.',
    icon: <BsClipboard2PulseFill size={22} className="text-danger" />,
    badge: 'Step 4'
  },
  {
    step: '05',
    title: 'Hospital Donation & Certification',
    description: 'Visit the accredited hospital blood bank. After safe clinical collection and cross-match verification, your donation history is logged and a life is saved.',
    icon: <BsAwardFill size={22} className="text-danger" />,
    badge: 'Step 5'
  }
];

const REQUESTER_STEPS = [
  {
    step: '01',
    title: 'Create Blood Request',
    description: 'Submit patient details, required blood serotype, units needed, hospital name, and urgency level (Normal, Urgent, Emergency).',
    icon: <BsDropletFill size={22} className="text-danger" />,
    badge: 'Phase 1'
  },
  {
    step: '02',
    title: 'Algorithmic Serological Matching',
    description: 'Lifeline matching engine identifies compatible donor types (including universal donors like O-) and calculates real-time distances using the Haversine formula.',
    icon: <BsSearch size={22} className="text-danger" />,
    badge: 'Phase 2'
  },
  {
    step: '03',
    title: 'Live Interactive Radar View',
    description: 'View active voluntary donors on OpenStreetMap with proximity filters (5 km, 10 km, 25 km, 50 km). Donor exact coordinates are masked to protect donor safety.',
    icon: <BsGeoAltFill size={22} className="text-danger" />,
    badge: 'Phase 3'
  },
  {
    step: '04',
    title: 'Review Donor Medical Profile',
    description: 'Inspect the donor’s pre-donation declaration, donation history, cooldown eligibility, and clinical verification status before scheduling collection.',
    icon: <BsShieldCheck size={22} className="text-danger" />,
    badge: 'Phase 4'
  },
  {
    step: '05',
    title: 'Hospital Transfusion Fulfillment',
    description: 'Track request lifecycle in real-time from PENDING to ACCEPTED, SCREENING_SUBMITTED, and FULFILLED once blood units are safely collected.',
    icon: <BsCheckCircleFill size={22} className="text-success" />,
    badge: 'Phase 5'
  }
];

const ELIGIBILITY_RULES = [
  { rule: 'Age Range', req: '18 to 65 years old', detail: 'Fit and healthy individuals within legal age limit' },
  { rule: 'Minimum Weight', req: 'At least 45 kg (50 kg for double red cell)', detail: 'Ensures donor blood volume tolerance' },
  { rule: 'Cooldown Period', req: '90 days between whole blood donations', detail: 'Allows complete iron and red cell replenishment' },
  { rule: 'Haemoglobin Level', req: '≥ 12.5 g/dL (tested on site)', detail: 'Prevents donor anaemia and guarantees recipient safety' },
  { rule: 'Health Declaration', req: 'Free from acute infections & untreated conditions', detail: 'Must be verified by qualified medical personnel' }
];

const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState('donor');

  return (
    <div className="bg-light pb-5">
      {/* Hero Header */}
      <section 
        className="py-5 text-white" 
        style={{ 
          background: 'linear-gradient(135deg, #101828 0%, #1E293B 55%, #991B1B 100%)' 
        }}
      >
        <div className="container py-4 text-center" style={{ maxWidth: '820px' }}>
          <span 
            className="badge rounded-pill px-3 py-1 mb-3 fw-bold small text-uppercase"
            style={{ background: 'rgba(220, 38, 38, 0.25)', border: '1px solid rgba(220, 38, 38, 0.4)', color: '#FCA5A5' }}
          >
            TRANSPARENT & CLINICALLY COORDINATED
          </span>
          <h1 className="display-5 fw-extrabold mb-3" style={{ letterSpacing: '-0.03em' }}>
            How Lifeline Works
          </h1>
          <p className="lead text-light text-opacity-80 mb-4 fs-6" style={{ lineHeight: '1.7' }}>
            A high-precision healthcare platform bridging voluntary blood donors, accredited hospital blood banks, and urgent transfusion requests across India through real-time geolocation matching.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link to="/register" className="btn btn-blood btn-lg px-4 py-2.5 fw-bold shadow-sm">
              <BsPersonPlusFill className="me-2" /> Register as a Donor
            </Link>
            <Link to="/find-donors" className="btn btn-outline-light btn-lg px-4 py-2.5 fw-bold">
              <BsSearch className="me-2" /> Explore Live Radar Map
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container py-5">
        {/* Navigation Tabs */}
        <div className="d-flex justify-content-center mb-5">
          <div className="bg-white p-1.5 rounded-pill shadow-xs border d-inline-flex gap-1">
            <button
              type="button"
              className={`btn rounded-pill px-4 py-2 fw-bold text-sm transition-all ${
                activeTab === 'donor'
                  ? 'btn-blood shadow-sm'
                  : 'btn-light text-secondary'
              }`}
              onClick={() => setActiveTab('donor')}
            >
              <BsDropletFill className="me-1.5" /> For Blood Donors
            </button>
            <button
              type="button"
              className={`btn rounded-pill px-4 py-2 fw-bold text-sm transition-all ${
                activeTab === 'requester'
                  ? 'btn-blood shadow-sm'
                  : 'btn-light text-secondary'
              }`}
              onClick={() => setActiveTab('requester')}
            >
              <BsHospital className="me-1.5" /> For Requesters &amp; Hospitals
            </button>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="row g-4 mb-5">
          {(activeTab === 'donor' ? DONOR_STEPS : REQUESTER_STEPS).map((item, idx) => (
            <div key={idx} className="col-md-6 col-lg-4">
              <div className="bc-card bc-card-hover p-4 h-100 bg-white border rounded-3 shadow-xs d-flex flex-column">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div 
                    className="rounded-3 p-2.5 bg-danger-subtle d-inline-flex align-items-center justify-content-center"
                    style={{ width: '48px', height: '48px' }}
                  >
                    {item.icon}
                  </div>
                  <span className="badge bg-light text-muted border px-2.5 py-1 rounded-pill small fw-bold">
                    {item.badge}
                  </span>
                </div>
                <div className="text-danger fw-extrabold small mb-1">{item.step}</div>
                <h5 className="fw-bold text-dark mb-2">{item.title}</h5>
                <p className="text-secondary small mb-0 lh-base flex-grow-1">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Clinical Eligibility Table */}
        <div className="bc-card p-4 p-lg-5 bg-white rounded-4 border shadow-sm mb-5">
          <div className="d-flex align-items-center gap-2 mb-3">
            <span className="rounded-circle p-2 bg-success-subtle text-success">
              <BsShieldCheck size={20} />
            </span>
            <div>
              <h4 className="fw-bold text-dark mb-0">General Donor Eligibility Standard</h4>
              <small className="text-muted">Standard criteria based on national blood transfusion guidelines</small>
            </div>
          </div>

          <div className="table-responsive mt-3">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col" style={{ width: '25%' }}>Clinical Parameter</th>
                  <th scope="col" style={{ width: '35%' }}>Requirement</th>
                  <th scope="col" style={{ width: '40%' }}>Clinical Rationale</th>
                </tr>
              </thead>
              <tbody>
                {ELIGIBILITY_RULES.map((row, idx) => (
                  <tr key={idx}>
                    <td>
                      <strong className="text-dark d-flex align-items-center gap-1.5">
                        <BsCheckLg className="text-success" size={13} /> {row.rule}
                      </strong>
                    </td>
                    <td>
                      <span className="badge bg-danger-subtle text-danger border border-danger-subtle px-2.5 py-1 rounded-pill">
                        {row.req}
                      </span>
                    </td>
                    <td className="text-muted small">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-3 bg-light rounded-3 border d-flex align-items-start gap-2.5 text-secondary small">
            <BsExclamationTriangleFill className="text-danger flex-shrink-0 mt-0.5" size={16} />
            <div>
              <strong className="text-dark">Important Clinical Notice:</strong> Online pre-screening forms serve as an initial decision-support filter. The final determination of medical fitness and cross-matching is exclusively conducted by certified physicians and laboratory officers at the donation facility prior to phlebotomy.
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div 
          className="p-4 p-lg-5 rounded-4 text-white text-center shadow-sm"
          style={{ background: 'linear-gradient(135deg, #DC2626 0%, #991B1B 100%)' }}
        >
          <h3 className="fw-extrabold mb-2">Ready to Save a Life in Your Community?</h3>
          <p className="text-light text-opacity-90 mb-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
            It takes only 15 minutes to donate blood, and each unit can save up to three lives. Join Lifeline today.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link to="/register" className="btn btn-light text-danger fw-bold px-4 py-2.5 rounded-pill shadow-xs">
              Register as Donor
            </Link>
            <Link to="/find-donors" className="btn btn-outline-light fw-bold px-4 py-2.5 rounded-pill">
              Find Nearby Donors <BsArrowRight className="ms-1.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;

