import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BsHeartFill, 
  BsShieldCheck, 
  BsAwardFill, 
  BsExclamationTriangleFill, 
  BsBroadcastPin, 
  BsHospital, 
  BsPeopleFill, 
  BsCheckCircleFill, 
  BsArrowRight,
  BsDropletFill
} from 'react-icons/bs';

const About = () => {
  return (
    <div className="py-5 bg-light min-vh-100">
      <div className="container" style={{ maxWidth: '1080px' }}>
        
        {/* Header Title */}
        <div className="text-center max-w-700 mx-auto mb-5">
          <h1 className="fw-extrabold text-dark mb-3">Connecting Humanity in Critical Moments</h1>
          <p className="lead text-secondary fs-6">
            Lifeline is an emergency healthcare technology platform engineered to bridge the critical gap between voluntary blood donors, patients in acute need, and licensed hospital transfusion centers.
          </p>
        </div>

        {/* 1. Mission and Vision Cards */}
        <div className="row g-4 mb-5">
          <div className="col-md-6">
            <div className="bc-card p-4 bg-white h-100 shadow-sm border card-red-soft">
              <div className="d-flex align-items-center gap-2 mb-2">
                <BsHeartFill size={20} style={{ color: 'var(--bc-primary)' }} />
                <h4 className="fw-bold text-dark mb-0">Our Mission</h4>
              </div>
              <p className="text-secondary small mb-0 lh-base">
                To build the nation's most responsive, trustworthy, and medically compliant digital donor network — empowering healthcare facilities and patient families to instantly reach verified blood donors during emergencies, scheduled surgeries, and ongoing oncological care.
              </p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="bc-card p-4 bg-white h-100 shadow-sm border">
              <div className="d-flex align-items-center gap-2 mb-2">
                <BsShieldCheck size={22} className="text-primary" />
                <h4 className="fw-bold text-dark mb-0">Our Vision</h4>
              </div>
              <p className="text-secondary small mb-0 lh-base">
                A healthcare ecosystem where no patient loses their life or experiences clinical complications due to the unavailability of safe, compatible blood products. We believe altruistic voluntary blood donation is a vital pillar of compassionate public health.
              </p>
            </div>
          </div>
        </div>

        {/* 2. The Problem We Solve */}
        <div className="bc-card p-4 p-md-5 bg-white mb-5 shadow-sm">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <span className="badge bg-warning-subtle text-warning border border-warning-subtle rounded-pill px-3 py-1 mb-2 fw-bold small text-uppercase">
                The Critical Challenge
              </span>
              <h3 className="fw-bold mb-3 text-dark">The Problem We Solve</h3>
              <p className="text-secondary small mb-3">
                During medical emergencies, road accidents, maternal hemorrhages, and complex cardiothoracic surgeries, every second matters. Traditional blood acquisition workflows are frequently hindered by:
              </p>
              <ul className="list-unstyled d-flex flex-column gap-2 small text-secondary mb-0">
                <li className="d-flex align-items-start gap-2">
                  <BsExclamationTriangleFill className="text-danger mt-1 flex-shrink-0" />
                  <span><strong>Fragmented Inventories:</strong> Hospital blood banks operate in isolation, making cross-facility discovery slow and cumbersome.</span>
                </li>
                <li className="d-flex align-items-start gap-2">
                  <BsExclamationTriangleFill className="text-danger mt-1 flex-shrink-0" />
                  <span><strong>Desperate Panic Calls:</strong> Patient families are forced to post unverified phone numbers on social media, leading to spam and privacy breaches.</span>
                </li>
                <li className="d-flex align-items-start gap-2">
                  <BsExclamationTriangleFill className="text-danger mt-1 flex-shrink-0" />
                  <span><strong>Stale Geolocation:</strong> Static donor registries fail because donors move, travel, or are in cooldown, resulting in 80%+ unfulfilled outreach attempts.</span>
                </li>
              </ul>
            </div>
            <div className="col-lg-6">
              <div className="p-4 rounded-3 border" style={{ backgroundColor: 'var(--bc-primary-subtle)' }}>
                <h5 className="fw-bold mb-3" style={{ color: 'var(--bc-primary)' }}>Lifeline's Architectural Solution</h5>
                <p className="small text-secondary mb-3">
                  Lifeline resolves these challenges with real-time geospatial matching, privacy perimeter masking, and automated clinical verification workflows:
                </p>
                <div className="d-flex flex-column gap-2.5 small">
                  <div className="d-flex align-items-center gap-2 text-dark">
                    <BsCheckCircleFill className="text-success flex-shrink-0" />
                    <span>Instant algorithmic match based on strict ABO/Rh serological compatibility.</span>
                  </div>
                  <div className="d-flex align-items-center gap-2 text-dark">
                    <BsCheckCircleFill className="text-success flex-shrink-0" />
                    <span>Real-time proximity calculation (5–50 km) using MongoDB 2dsphere indexing.</span>
                  </div>
                  <div className="d-flex align-items-center gap-2 text-dark">
                    <BsCheckCircleFill className="text-success flex-shrink-0" />
                    <span>Complete privacy protection: phone and live GPS expire automatically after 30 mins.</span>
                  </div>
                  <div className="d-flex align-items-center gap-2 text-dark">
                    <BsCheckCircleFill className="text-success flex-shrink-0" />
                    <span>Digital pre-donation medical health declaration to protect donor and recipient wellbeing.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. How the Platform Works */}
        <div className="bc-card p-4 p-md-5 bg-white mb-5 shadow-sm">
          <div className="text-center max-w-700 mx-auto mb-4">
            <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 mb-2 fw-bold small text-uppercase">
              Clinical Workflow
            </span>
            <h3 className="fw-bold mb-2 text-dark">How the Platform Works</h3>
            <p className="text-secondary small">
              A transparent, high-speed coordination loop designed for emergency and routine medical requirements.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-3.5 bg-light rounded-3 border h-100 text-center">
                <div className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center text-white" style={{ width: 48, height: 48, backgroundColor: 'var(--bc-primary)' }}>
                  <BsHospital size={22} />
                </div>
                <h5 className="fw-bold text-dark mb-1">1. Request Submitted</h5>
                <p className="text-muted small mb-0">
                  Hospital staff or authorized patient kin post a blood request with required units, blood group, hospital facility, and required date.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-3.5 bg-light rounded-3 border h-100 text-center">
                <div className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center text-white bg-primary" style={{ width: 48, height: 48 }}>
                  <BsBroadcastPin size={22} />
                </div>
                <h5 className="fw-bold text-dark mb-1">2. Geospatial Dispatch</h5>
                <p className="text-muted small mb-0">
                  Lifeline's engine matches nearby compatible donors within registered radiuses, alerting active donors via WebSocket and email notifications.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-3.5 bg-light rounded-3 border h-100 text-center">
                <div className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center text-white bg-success" style={{ width: 48, height: 48 }}>
                  <BsShieldCheck size={22} />
                </div>
                <h5 className="fw-bold text-dark mb-1">3. Clinical Transfusion</h5>
                <p className="text-muted small mb-0">
                  Donor submits digital screening, hospital transfusion officer verifies clearance, the draw takes place, and a life is saved.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Why Blood Donation Matters */}
        <div className="bc-card p-4 p-md-5 bg-white mb-5 shadow-sm">
          <div className="text-center max-w-700 mx-auto mb-4">
            <span className="badge rounded-pill px-3 py-1 mb-2 fw-bold text-uppercase" style={{ backgroundColor: 'var(--bc-light-red)', color: 'var(--bc-primary)', border: '1px solid rgba(198, 40, 40, 0.2)' }}>
              Healthcare Impact
            </span>
            <h3 className="fw-bold mb-2 text-dark">Why Blood Donation Matters</h3>
            <p className="text-secondary small">
              Blood cannot be manufactured synthetically. It is a perishable biological gift that only human altruism can provide.
            </p>
          </div>

          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="p-3 border rounded-3 bg-light h-100">
                <h2 className="fw-extrabold mb-1" style={{ color: 'var(--bc-primary)' }}>1 Pint = 3 Lives</h2>
                <strong className="text-dark d-block mb-1">Three Lives Supported</strong>
                <p className="text-muted small mb-0">
                  Whole blood is separated into packed red blood cells, platelets, and plasma — directly assisting trauma victims, pediatric patients, and cancer therapies.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-3 border rounded-3 bg-light h-100">
                <h2 className="fw-extrabold text-primary mb-1">42 Days</h2>
                <strong className="text-dark d-block mb-1">Red Cell Shelf Life</strong>
                <p className="text-muted small mb-0">
                  Red blood cells remain clinically viable for only 42 days, and platelets expire within 5 days, requiring a continuous, predictable donor pipeline.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-3 border rounded-3 bg-light h-100">
                <h2 className="fw-extrabold text-success mb-1">90 Days</h2>
                <strong className="text-dark d-block mb-1">Healthy Recovery Hiatus</strong>
                <p className="text-muted small mb-0">
                  Healthy adults replenish fluid volume within 24 hours and red cells in 4–8 weeks. A 90-day cooldown safely maintains optimal donor iron levels.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Core Values & Principles */}
        <div className="bc-card p-4 p-md-5 bg-white mb-5 shadow-sm">
          <h3 className="fw-bold mb-4 text-center text-dark">Our Guiding Principles</h3>
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="p-3">
                <BsHeartFill style={{ color: 'var(--bc-primary)' }} className="mb-3" size={36} />
                <h5 className="fw-bold text-dark">Altruistic Donation</h5>
                <p className="text-muted small mb-0">
                  We champion purely voluntary, non-remunerated donation adhering strictly to World Health Organization (WHO) and National Blood Policy ethics.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3">
                <BsShieldCheck className="text-primary mb-3" size={36} />
                <h5 className="fw-bold text-dark">Clinical Rigor</h5>
                <p className="text-muted small mb-0">
                  We treat certified hospital blood banking officers and laboratory technicians as the authoritative decision-makers for transfusion safety.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3">
                <BsAwardFill className="text-warning mb-3" size={36} />
                <h5 className="fw-bold text-dark">Zero-Commercialization</h5>
                <p className="text-muted small mb-0">
                  Lifeline is 100% free for patients, hospitals, and voluntary donors. We charge zero platform fees or transaction levies.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="p-4 p-md-5 rounded-4 text-white text-center shadow-sm" style={{ backgroundColor: '#101828' }}>
          <h3 className="fw-bold mb-2 text-white">Join the Lifeline Emergency Network</h3>
          <p className="text-light text-opacity-75 small mx-auto mb-4" style={{ maxWidth: '600px' }}>
            Whether you are ready to donate blood, manage hospital transfusion requests, or support an urgent case in your family — your participation saves lives.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link to="/register" className="btn btn-blood rounded-pill px-4 py-2 fw-bold shadow-sm d-inline-flex align-items-center gap-2">
              <BsDropletFill /> Register as a Donor
            </Link>
            <Link to="/find-donors" className="btn btn-outline-light rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2">
              Find Blood Donors <BsArrowRight size={12} />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
