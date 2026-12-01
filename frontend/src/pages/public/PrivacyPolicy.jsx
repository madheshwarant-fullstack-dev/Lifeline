import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BsShieldCheck, 
  BsLockFill, 
  BsGeoAltFill, 
  BsHeartPulseFill, 
  BsCheckCircleFill, 
  BsExclamationCircleFill, 
  BsEnvelopeFill,
  BsFileEarmarkMedical
} from 'react-icons/bs';

const PrivacyPolicy = () => {
  return (
    <div className="bg-light pb-5">
      {/* Header */}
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
            CONFIDENTIALITY &amp; DATA PROTECTION
          </span>
          <h1 className="display-5 fw-extrabold mb-3" style={{ letterSpacing: '-0.03em' }}>
            Privacy Policy
          </h1>
          <p className="lead text-light text-opacity-80 mb-2 fs-6" style={{ lineHeight: '1.7' }}>
            Lifeline is committed to the highest standards of medical confidentiality, geolocation consent, and user data security.
          </p>
          <small className="text-light text-opacity-60">
            Last Updated: November 2026 • Compliant with Indian IT Act &amp; Healthcare Privacy Guidelines
          </small>
        </div>
      </section>

      {/* Main Policy Content */}
      <div className="container py-5" style={{ maxWidth: '880px' }}>
        <div className="bc-card p-4 p-md-5 bg-white rounded-4 border shadow-sm">
          {/* Section 1 */}
          <div className="mb-5">
            <h4 className="fw-bold text-dark d-flex align-items-center gap-2 mb-3">
              <span className="rounded-circle p-2 bg-danger-subtle text-danger" style={{ width: 34, height: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <BsShieldCheck size={18} />
              </span>
              1. Commitment to User Privacy
            </h4>
            <p className="text-secondary small lh-base">
              At <strong>Lifeline – Emergency Blood Network</strong> ("Lifeline", "we", "our"), we recognize the sensitive nature of personal health and location information. This Privacy Policy details our practices regarding the collection, storage, processing, and disclosure of data when you utilize our platform as a blood donor, patient requester, hospital representative, or general visitor.
            </p>
          </div>

          {/* Section 2 */}
          <div className="mb-5">
            <h4 className="fw-bold text-dark d-flex align-items-center gap-2 mb-3">
              <span className="rounded-circle p-2 bg-danger-subtle text-danger" style={{ width: 34, height: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <BsFileEarmarkMedical size={18} />
              </span>
              2. Information We Collect
            </h4>
            <ul className="text-secondary small lh-lg ps-3 mb-0">
              <li><strong>Account Identification:</strong> Full name, verified email address, contact phone number, hashed password, and role (Donor, Requester, Hospital, Admin).</li>
              <li><strong>Serological Profile:</strong> ABO blood serotype and Rh factor (e.g., A+, O-, B+, AB-), self-reported donation history, and last donation date.</li>
              <li><strong>Consented Geolocation Data:</strong> GPS coordinates (latitude/longitude) captured strictly via the HTML5 Geolocation API only when you explicitly press "Enable Live Location".</li>
              <li><strong>Medical Pre-Screening Declarations:</strong> Voluntary digital answers to eligibility questionnaires (such as general health declarations, recent travel, surgeries, or medications).</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="mb-5">
            <h4 className="fw-bold text-dark d-flex align-items-center gap-2 mb-3">
              <span className="rounded-circle p-2 bg-danger-subtle text-danger" style={{ width: 34, height: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <BsGeoAltFill size={18} />
              </span>
              3. Geolocation &amp; Privacy Shielding
            </h4>
            <p className="text-secondary small lh-base">
              We apply strict technical safeguards to live location records:
            </p>
            <div className="p-3 bg-light rounded-3 border mb-3">
              <div className="d-flex align-items-start gap-2 mb-2 text-dark small">
                <BsCheckCircleFill className="text-success mt-0.5" />
                <span><strong>Explicit Opt-In Only:</strong> GPS coordinates are never polled or recorded without affirmative user consent.</span>
              </div>
              <div className="d-flex align-items-start gap-2 mb-2 text-dark small">
                <BsCheckCircleFill className="text-success mt-0.5" />
                <span><strong>Approximate Map Precision:</strong> Public and requester radar views display approximate locations (~110m–500m precision) to avoid pinpointing exact residences.</span>
              </div>
              <div className="d-flex align-items-start gap-2 mb-2 text-dark small">
                <BsCheckCircleFill className="text-success mt-0.5" />
                <span><strong>30-Minute Automatic Expiration:</strong> Stale coordinates are automatically scrubbed by our backend reaper after 30 minutes of inactivity.</span>
              </div>
              <div className="d-flex align-items-start gap-2 text-dark small">
                <BsCheckCircleFill className="text-success mt-0.5" />
                <span><strong>Instant Revocation:</strong> Donors can terminate location sharing at any time with one click in their donor dashboard.</span>
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <div className="mb-5">
            <h4 className="fw-bold text-dark d-flex align-items-center gap-2 mb-3">
              <span className="rounded-circle p-2 bg-danger-subtle text-danger" style={{ width: 34, height: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <BsLockFill size={18} />
              </span>
              4. Data Security &amp; Access Controls
            </h4>
            <p className="text-secondary small lh-base">
              All data transmitted between your browser and our servers is encrypted using industry-standard TLS protocols. Passwords are cryptographically hashed using bcrypt with salt rounds of 12. Authentication sessions use tamper-evident JSON Web Tokens (JWT). Private medical declarations are strictly segregated and shielded from unauthorized third parties.
            </p>
          </div>

          {/* Section 5 */}
          <div className="mb-5">
            <h4 className="fw-bold text-dark d-flex align-items-center gap-2 mb-3">
              <span className="rounded-circle p-2 bg-danger-subtle text-danger" style={{ width: 34, height: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <BsExclamationCircleFill size={18} />
              </span>
              5. Non-Commercial Stance &amp; Prohibition of Sale
            </h4>
            <p className="text-secondary small lh-base">
              Lifeline never sells, trades, leases, or monetizes user personal or health information to third-party advertisers, data brokers, or marketing entities. Information is utilized exclusively to facilitate life-saving blood donation matching in compliance with applicable public health laws.
            </p>
          </div>

          {/* Section 6: Grievance Officer */}
          <div className="p-4 bg-light rounded-3 border">
            <h5 className="fw-bold text-dark mb-2">Privacy Grievance Officer</h5>
            <p className="text-muted small mb-2">
              For inquiries, data correction requests, or account deletion, please contact our data governance team:
            </p>
            <div className="d-flex align-items-center gap-2 text-dark small">
              <BsEnvelopeFill className="text-danger" />
              <span>Email: <strong>privacy@bloodconnect.org</strong></span>
            </div>
          </div>
        </div>

        <div className="text-center mt-4">
          <Link to="/" className="btn btn-outline-secondary btn-sm rounded-pill px-4 py-2">
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

