import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { requestService } from '../../services/requestService';
import { donorService } from '../../services/donorService';
import UrgencyBadge from '../../components/common/UrgencyBadge';
import StatusBadge from '../../components/common/StatusBadge';
import DisclaimerAlert from '../../components/common/DisclaimerAlert';
import AnimatedCounter from '../../components/common/AnimatedCounter';
import ScrollReveal from '../../components/common/ScrollReveal';
import FloatingBloodDrop from '../../components/common/FloatingBloodDrop';
import BloodDrop3D from '../../components/3d/BloodDrop3D';
import TiltCard from '../../components/3d/TiltCard';
import { 
  BsDropletFill, 
  BsSearch, 
  BsPersonPlusFill, 
  BsHospital, 
  BsCheckCircleFill, 
  BsArrowRight,
  BsGeoAltFill,
  BsHeartPulseFill,
  BsShieldCheck,
  BsExclamationTriangleFill,
  BsClockHistory,
  BsInfoCircleFill,
  BsCalendarCheckFill,
  BsCheckLg,
  BsTelephoneFill,
  BsEnvelopeFill,
  BsChevronDown,
  BsChevronUp,
  BsAwardFill
} from 'react-icons/bs';

// Serological Compatibility Table for Interactive Matrix
const COMPATIBILITY_DATA = {
  'O-': {
    canGiveTo: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
    canReceiveFrom: ['O-'],
    type: 'Universal Red Cell Donor',
    description: 'O- blood is the universal red cell donor type. It is essential in critical trauma and emergency transfusions when the patient’s type is unknown.'
  },
  'O+': {
    canGiveTo: ['O+', 'A+', 'B+', 'AB+'],
    canReceiveFrom: ['O+', 'O-'],
    type: 'High-Demand Positive Type',
    description: 'O+ is the most frequently requested blood type globally, compatible with all Rh-positive patient recipients.'
  },
  'A-': {
    canGiveTo: ['A-', 'A+', 'AB-', 'AB+'],
    canReceiveFrom: ['A-', 'O-'],
    type: 'Rare Negative Donor',
    description: 'A- red blood cells can be safely given to both A and AB patients regardless of Rh status.'
  },
  'A+': {
    canGiveTo: ['A+', 'AB+'],
    canReceiveFrom: ['A+', 'A-', 'O+', 'O-'],
    type: 'Common Clinical Type',
    description: 'A+ is one of the highest volume blood types required daily for surgeries, trauma care, and cancer treatments.'
  },
  'B-': {
    canGiveTo: ['B-', 'B+', 'AB-', 'AB+'],
    canReceiveFrom: ['B-', 'O-'],
    type: 'Critical Rare Type',
    description: 'B- is present in less than 2% of the population, making matched voluntary donors particularly vital during emergencies.'
  },
  'B+': {
    canGiveTo: ['B+', 'AB+'],
    canReceiveFrom: ['B+', 'B-', 'O+', 'O-'],
    type: 'High-Frequency Donor',
    description: 'B+ donors can save lives of both B+ and AB+ recipients with high clinical efficacy.'
  },
  'AB-': {
    canGiveTo: ['AB-', 'AB+'],
    canReceiveFrom: ['AB-', 'A-', 'B-', 'O-'],
    type: 'Universal Plasma Donor',
    description: 'AB- is the rarest blood type. AB plasma is universal and can be safely transfused to any patient.'
  },
  'AB+': {
    canGiveTo: ['AB+'],
    canReceiveFrom: ['AB+', 'AB-', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-'],
    type: 'Universal Recipient',
    description: 'AB+ individuals are universal red blood cell recipients and can safely receive transfusions from all ABO blood groups.'
  }
};

const BLOOD_GROUPS = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];

const FAQS = [
  {
    q: "Who is medically eligible to donate blood on Lifeline?",
    a: "Generally, healthy individuals between 18 and 65 years of age, weighing at least 45 kg, with a hemoglobin count of 12.5 g/dL or higher. All voluntary donors complete a standard clinical questionnaire verified by hospital transfusion officers before collection."
  },
  {
    q: "How does Lifeline protect donor location and privacy?",
    a: "Lifeline never publishes your exact home or GPS coordinates. We employ privacy perimeter masking (~250m safe jitter). Your precise coordinates are shared exclusively with verified hospital coordinators during active emergency matching, and automatically expire after 30 minutes of inactivity."
  },
  {
    q: "How often can I donate blood?",
    a: "Under clinical standards, whole blood donors must observe a minimum 90-day cooldown period between donations to allow iron reserves and red cell volume to fully regenerate. Lifeline automatically enforces this cooldown on your dashboard."
  },
  {
    q: "Is there any financial charge or fee for donating or requesting blood?",
    a: "No. Lifeline is a 100% voluntary, non-commercial emergency healthcare network. Blood donation is completely voluntary, and our platform is free for both patients and donors."
  }
];

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [openRequests, setOpenRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('O-');
  const [openFaq, setOpenFaq] = useState(0);

  // Quick Search state
  const [searchBg, setSearchBg] = useState('');
  const [searchCity, setSearchCity] = useState('');

  const [stats, setStats] = useState({
    totalDonors: 0,
    totalRequests: 0,
    successfulDonations: 0,
    availableDonors: 0,
    totalHospitals: 0
  });
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    // 1. Fetch real open blood requests
    const fetchRequests = async () => {
      try {
        const res = await requestService.getRequests();
        if (res && res.data) {
          const active = res.data.filter(r => 
            ['OPEN', 'PENDING', 'MATCHED'].includes(r.status)
          );
          setOpenRequests(active.slice(0, 4));
        }
      } catch (e) {
        console.warn('Failed loading open requests:', e);
      } finally {
        setLoadingRequests(false);
      }
    };

    // 2. Fetch real live telemetry statistics from database
    const fetchLiveStats = async () => {
      try {
        const res = await donorService.getPublicStats();
        if (res && res.data) {
          setStats(res.data);
        }
      } catch (e) {
        console.warn('Failed loading platform stats:', e);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchRequests();
    fetchLiveStats();
  }, []);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchBg) params.append('bloodGroup', searchBg);
    if (searchCity) {
      params.append('search', searchCity.trim());
      params.append('city', searchCity.trim());
    }
    navigate(`/find-donors?${params.toString()}`);
  };

  const compat = COMPATIBILITY_DATA[selectedBloodGroup];
  const heroVideoRef = useRef(null);

  useEffect(() => {
    const videoEl = heroVideoRef.current;
    if (!videoEl) return;

    videoEl.muted = true;
    videoEl.playsInline = true;

    let attempts = 0;
    let retryTimer = null;

    const tryPlay = () => {
      if (!videoEl.paused) {
        if (retryTimer) window.clearInterval(retryTimer);
        return;
      }
      videoEl.play().catch(() => {});
    };

    tryPlay();
    videoEl.addEventListener('loadeddata', tryPlay);
    videoEl.addEventListener('canplay', tryPlay);

    // Retry briefly in case browser deferred autoplay while intro overlay was inert
    retryTimer = window.setInterval(() => {
      attempts += 1;
      if (!videoEl.paused || attempts >= 20) {
        window.clearInterval(retryTimer);
        retryTimer = null;
        return;
      }
      videoEl.play().catch(() => {});
    }, 300);

    return () => {
      videoEl.removeEventListener('loadeddata', tryPlay);
      videoEl.removeEventListener('canplay', tryPlay);
      if (retryTimer) window.clearInterval(retryTimer);
    };
  }, []);

  return (
    <div className="home-mild-red">
      {/* 1. HERO SECTION – WARM & COMPASSIONATE (MILD RED THEME) */}
      <section 
        className="py-5 py-lg-6 position-relative overflow-hidden"
        style={{ 
          background: 'linear-gradient(180deg, #FAE6E6 0%, #FCEEEE 60%, #FDF2F2 100%)'
        }}
      >
        <div className="container py-3 position-relative">
          <div className="row align-items-center g-5">
            {/* Left Column: Human Storytelling, Warm Typography, Direct Action */}
            <div className="col-lg-6">
              <div 
                className="d-inline-flex align-items-center gap-2 px-3 py-1.5 rounded-pill mb-3 shadow-xs" 
                style={{ backgroundColor: 'var(--warm-crimson-soft)', border: '1px solid var(--warm-crimson-border)' }}
              >
                <span className="pulse-dot bg-danger" />
                <span className="small fw-semibold text-warm-crimson" style={{ letterSpacing: '0.02em', fontSize: '12px' }}>
                  A voluntary circle of care in your neighborhood
                </span>
              </div>
              
              <h1 className="display-4 fw-extrabold text-warm-dark mb-3 lh-sm hero-headline-animate" style={{ letterSpacing: '-0.025em' }}>
                Every drop connects us. <span className="text-warm-crimson">A community ready to give.</span>
              </h1>
              
              <p className="text-warm-muted lead fs-6 mb-4 hero-subtitle-animate" style={{ maxWidth: '520px', lineHeight: '1.75' }}>
                When a neighbor or family urgently needs compatible blood, our verified local network bridges the distance in minutes. Safe, certified by accredited hospitals, and 100% voluntary.
              </p>

              {/* Action Buttons with Warm Pill Tactility */}
              <div className="d-flex flex-wrap gap-3 mb-4 pb-1 hero-cta-animate">
                <Link 
                  to="/find-donors" 
                  className="btn btn-warm-crimson px-4 py-2.5 fw-semibold d-inline-flex align-items-center gap-2 shadow-sm"
                >
                  <i className="bi bi-search"></i> Find Blood Donors
                </Link>
                <Link 
                  to="/register" 
                  className="btn btn-warm-outline px-4 py-2.5 fw-semibold d-inline-flex align-items-center gap-2"
                >
                  <i className="bi bi-heart-fill text-danger fs-6"></i> Become a Voluntary Donor
                </Link>
              </div>

              {/* Human-Centric Trust Markers */}
              <div 
                className="d-flex flex-wrap align-items-center gap-4 text-warm-muted small pt-3 border-top hero-cta-animate"
                style={{ borderColor: 'var(--warm-border)' }}
              >
                <div className="d-flex align-items-center gap-1.5">
                  <i className="bi bi-shield-check text-success fs-6"></i>
                  <span>Verified with Accredited Hospitals</span>
                </div>
                <div className="d-flex align-items-center gap-1.5">
                  <i className="bi bi-geo-alt-fill text-danger fs-6"></i>
                  <span>Avg. Match &lt; 15 Mins</span>
                </div>
                <div className="d-flex align-items-center gap-1.5">
                  <i className="bi bi-heart-pulse-fill text-danger fs-6"></i>
                  <span>Zero Commercial Fees</span>
                </div>
              </div>
            </div>

            {/* Right Column: Seamless Blood Drop Video Showcase */}
            <div className="col-lg-6">
              <div
                className="position-relative w-100 mx-auto"
                style={{
                  maxWidth: '580px',
                  minHeight: '300px',
                  aspectRatio: '16 / 9',
                  mixBlendMode: 'multiply',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 46% 48% at 50% 50%, #000 28%, rgba(0, 0, 0, 0.55) 58%, transparent 94%)',
                  maskImage:
                    'radial-gradient(ellipse 46% 48% at 50% 50%, #000 28%, rgba(0, 0, 0, 0.55) 58%, transparent 94%)'
                }}
              >
                <video
                  ref={heroVideoRef}
                  src="/Blood_droplet_creates_logo_reveal_400a6135_t0-2.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  className="w-100 h-100 d-block position-relative"
                  style={{
                    objectFit: 'cover',
                    filter: 'brightness(1.22) contrast(1.18) saturate(1.18)'
                  }}
                />
              </div>
            </div>
          </div>

          {/* Smooth Scroll Down Indicator */}
          <div className="d-flex justify-content-center mt-5 pt-1">
            <a 
              href="#quick-search" 
              className="scroll-indicator-btn" 
              aria-label="Scroll to Quick Search"
              title="Scroll to Community Donor Search"
            >
              <BsChevronDown size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* 2. REAL-TIME IMPACT TELEMETRY – WARM FRIENDLY CARDS */}
      <section className="py-4 py-lg-5 bg-warm-canvas border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
        <div className="container">
          <ScrollReveal animation="fade-up">
            <div className="row g-3 text-center">
              <div className="col-6 col-md-3">
                <TiltCard maxTilt={5} scale={1.02} className="h-100">
                  <div className="p-4 card-warm-friendly h-100 d-flex flex-column align-items-center justify-content-center gap-1.5">
                    <span 
                      className="badge rounded-pill px-3 py-1 mb-1 fw-bold" 
                      style={{ backgroundColor: 'var(--warm-crimson-soft)', color: 'var(--warm-crimson)', fontSize: '0.72rem' }}
                    >
                      <i className="bi bi-people-fill me-1"></i> Community
                    </span>
                    <small className="text-warm-muted text-uppercase fw-semibold d-block" style={{ fontSize: '0.72rem', letterSpacing: '0.05em' }}>
                      Registered Donors
                    </small>
                    <h3 className="fw-bold text-warm-dark my-1 tabular-nums">
                      {loadingStats ? (
                        <span className="spinner-border spinner-border-sm text-danger" />
                      ) : (
                        <AnimatedCounter value={stats.totalDonors || 0} />
                      )}
                    </h3>
                    <small className="text-warm-muted" style={{ fontSize: '0.82rem' }}>Verified neighbors standing by</small>
                  </div>
                </TiltCard>
              </div>

              <div className="col-6 col-md-3">
                <TiltCard maxTilt={5} scale={1.02} className="h-100">
                  <div className="p-4 card-warm-friendly h-100 d-flex flex-column align-items-center justify-content-center gap-1.5">
                    <span 
                      className="badge rounded-pill px-3 py-1 mb-1 fw-bold" 
                      style={{ backgroundColor: 'var(--warm-sage-soft)', color: 'var(--warm-sage)', fontSize: '0.72rem' }}
                    >
                      <i className="bi bi-broadcast me-1"></i> Live Radar
                    </span>
                    <small className="text-success text-uppercase fw-semibold d-block" style={{ fontSize: '0.72rem', letterSpacing: '0.05em' }}>
                      Active Donors Ready
                    </small>
                    <h3 className="fw-bold text-success my-1 tabular-nums">
                      {loadingStats ? (
                        <span className="spinner-border spinner-border-sm text-success" />
                      ) : (
                        <AnimatedCounter value={stats.availableDonors || 0} />
                      )}
                    </h3>
                    <small className="text-warm-muted" style={{ fontSize: '0.82rem' }}>Available on live radar map</small>
                  </div>
                </TiltCard>
              </div>

              <div className="col-6 col-md-3">
                <TiltCard maxTilt={5} scale={1.02} className="h-100">
                  <div className="p-4 card-warm-friendly h-100 d-flex flex-column align-items-center justify-content-center gap-1.5">
                    <span 
                      className="badge rounded-pill px-3 py-1 mb-1 fw-bold" 
                      style={{ backgroundColor: 'var(--warm-crimson-soft)', color: 'var(--warm-crimson)', fontSize: '0.72rem' }}
                    >
                      <i className="bi bi-heart-pulse-fill me-1"></i> Emergency
                    </span>
                    <small className="text-warm-muted text-uppercase fw-semibold d-block" style={{ fontSize: '0.72rem', letterSpacing: '0.05em' }}>
                      Hospital Demands
                    </small>
                    <h3 className="fw-bold text-warm-dark my-1 tabular-nums">
                      {loadingStats ? (
                        <span className="spinner-border spinner-border-sm text-danger" />
                      ) : (
                        <AnimatedCounter value={stats.totalRequests || 0} />
                      )}
                    </h3>
                    <small className="text-warm-muted" style={{ fontSize: '0.82rem' }}>Verified active clinical cases</small>
                  </div>
                </TiltCard>
              </div>

              <div className="col-6 col-md-3">
                <TiltCard maxTilt={5} scale={1.02} className="h-100">
                  <div className="p-4 card-warm-friendly h-100 d-flex flex-column align-items-center justify-content-center gap-1.5">
                    <span 
                      className="badge rounded-pill px-3 py-1 mb-1 fw-bold" 
                      style={{ backgroundColor: 'var(--warm-crimson-soft)', color: 'var(--warm-crimson)', fontSize: '0.72rem' }}
                    >
                      <i className="bi bi-droplet-fill me-1"></i> Transfused
                    </span>
                    <small className="text-warm-crimson text-uppercase fw-semibold d-block" style={{ fontSize: '0.72rem', letterSpacing: '0.05em' }}>
                      Lives Supported
                    </small>
                    <h3 className="fw-bold text-warm-crimson my-1 tabular-nums">
                      {loadingStats ? (
                        <span className="spinner-border spinner-border-sm text-danger" />
                      ) : (
                        <AnimatedCounter value={stats.successfulDonations || 0} />
                      )}
                    </h3>
                    <small className="text-warm-muted" style={{ fontSize: '0.82rem' }}>Completed hospital donations</small>
                  </div>
                </TiltCard>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. WARM COMMUNITY DONOR SEARCH ISLAND */}
      <section id="quick-search" className="py-4 py-lg-5 bg-white border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
        <div className="container">
          <ScrollReveal animation="fade-up">
            <div className="warm-search-island p-3.5 p-md-4">
              <div className="row align-items-center g-3">
                <div className="col-lg-3">
                  <h5 className="fw-bold text-warm-dark mb-0 d-flex align-items-center gap-2">
                    <i className="bi bi-search text-warm-crimson fs-6"></i> Community Donor Search
                  </h5>
                  <small className="text-warm-muted">Find nearby voluntary donors in your neighborhood</small>
                </div>
                <div className="col-lg-9">
                  <form onSubmit={handleQuickSearch} className="row g-3 align-items-center">
                    <div className="col-sm-4">
                      <select
                        className="form-select"
                        style={{ height: '46px', borderRadius: '12px', borderColor: 'var(--warm-border)', fontSize: '0.925rem' }}
                        value={searchBg}
                        onChange={(e) => setSearchBg(e.target.value)}
                      >
                        <option value="">Select Blood Group...</option>
                        {BLOOD_GROUPS.map((bg) => (
                          <option key={bg} value={bg}>{bg}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-sm-5">
                      <input
                        type="text"
                        className="form-control"
                        style={{ height: '46px', borderRadius: '12px', borderColor: 'var(--warm-border)', fontSize: '0.925rem' }}
                        placeholder="Enter village, town, or city (e.g. Sriperumbudur, Lilavati)..."
                        value={searchCity}
                        onChange={(e) => setSearchCity(e.target.value)}
                      />
                    </div>
                    <div className="col-sm-3">
                      <button 
                        type="submit" 
                        className="btn btn-warm-crimson w-100 fw-semibold d-flex align-items-center justify-content-center gap-2 shadow-sm"
                        style={{ height: '46px' }}
                      >
                        <i className="bi bi-search"></i> Search Donors
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. ABOUT LIFELINE */}
      <section className="py-5 py-lg-6 bg-white border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
        <div className="container py-2">
          <ScrollReveal animation="fade-up">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <h2 className="fw-bold text-warm-dark mb-3">Bridging the Gap in Critical Blood Logistics</h2>
                <p className="text-warm-muted small mb-3 lh-base">
                  In medical emergencies, every minute lost searching for rare blood types can be life-threatening. Lifeline was built to solve this critical challenge through verified real-time geolocation matching and direct hospital coordination.
                </p>
                <p className="text-warm-muted small mb-4 lh-base">
                  We believe blood donation must remain 100% voluntary, certified, and non-commercial. Our technology empowers community members to stand by for their neighbors while preserving clinical privacy.
                </p>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <div className="p-3 card-warm-friendly">
                      <strong className="text-warm-dark d-flex align-items-center mb-1">
                        <i className="bi bi-heart-fill text-danger me-1.5"></i> Voluntary Network
                      </strong>
                      <small className="text-warm-muted">Zero commercial exploitation. 100% community-driven giving.</small>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="p-3 card-warm-friendly">
                      <strong className="text-warm-dark d-flex align-items-center mb-1">
                        <i className="bi bi-shield-check text-success me-1.5"></i> Clinical Safety
                      </strong>
                      <small className="text-warm-muted">Standardized pre-donation checklists verified by medical officers.</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="p-4 p-md-5 card-warm-friendly">
                  <h5 className="fw-bold text-warm-dark mb-3 d-flex align-items-center gap-2">
                    <BsAwardFill className="text-danger" /> Our Core Principles
                  </h5>
                  <ul className="list-unstyled mb-0 d-flex flex-column gap-3 small text-warm-muted">
                    <li className="d-flex align-items-start gap-2.5">
                      <BsCheckCircleFill className="text-success flex-shrink-0 mt-0.5" size={16} />
                      <span><strong>Real-Time Responsiveness:</strong> Proximity matching links requesters to donors within 15 minutes of emergency creation.</span>
                    </li>
                    <li className="d-flex align-items-start gap-2.5">
                      <BsCheckCircleFill className="text-success flex-shrink-0 mt-0.5" size={16} />
                      <span><strong>Privacy by Design:</strong> Approximate location masking protects donor residence from unauthorized public viewing.</span>
                    </li>
                    <li className="d-flex align-items-start gap-2.5">
                      <BsCheckCircleFill className="text-success flex-shrink-0 mt-0.5" size={16} />
                      <span><strong>Donor Health First:</strong> Strict 90-day cooldown enforcement prevents premature re-donation and donor exhaustion.</span>
                    </li>
                    <li className="d-flex align-items-start gap-2.5">
                      <BsCheckCircleFill className="text-success flex-shrink-0 mt-0.5" size={16} />
                      <span><strong>Transparent Transfusion Tracking:</strong> Full transparency across the 7-step transfusion coordination workflow.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. HOW LIFELINE WORKS (Simple 4-Step Process) */}
      <section className="py-5 py-lg-6 bg-warm-canvas border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
        <div className="container py-2">
          <ScrollReveal animation="fade-up">
            <div className="text-center mx-auto mb-5" style={{ maxWidth: '640px' }}>
              <h2 className="fw-bold text-warm-dark mb-2">How Lifeline Works</h2>
              <p className="text-warm-muted small">
                A straightforward, transparent healthcare workflow connecting donors and hospitals safely.
              </p>
            </div>
          </ScrollReveal>

          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <ScrollReveal animation="fade-up" delay={50} className="h-100">
                <TiltCard maxTilt={5} scale={1.02} className="h-100">
                  <div className="p-4 card-warm-friendly h-100 d-flex flex-column">
                    <div className="red-step-badge mb-3">01</div>
                    <h5 className="fw-bold text-warm-dark mb-2">Register as a Donor</h5>
                    <p className="text-warm-muted small mb-0 lh-base">
                      Create a secure profile with your blood group, contact number, and city. Private health history is never required for general registration.
                    </p>
                  </div>
                </TiltCard>
              </ScrollReveal>
            </div>

            <div className="col-md-6 col-lg-3">
              <ScrollReveal animation="fade-up" delay={150} className="h-100">
                <TiltCard maxTilt={5} scale={1.02} className="h-100">
                  <div className="p-4 card-warm-friendly h-100 d-flex flex-column">
                    <div className="red-step-badge mb-3">02</div>
                    <h5 className="fw-bold text-warm-dark mb-2">Proximity Matching</h5>
                    <p className="text-warm-muted small mb-0 lh-base">
                      When a hospital enters an emergency blood request, our matching system alerts compatible donors within 5 km to 50 km in real-time.
                    </p>
                  </div>
                </TiltCard>
              </ScrollReveal>
            </div>

            <div className="col-md-6 col-lg-3">
              <ScrollReveal animation="fade-up" delay={250} className="h-100">
                <TiltCard maxTilt={5} scale={1.02} className="h-100">
                  <div className="p-4 card-warm-friendly h-100 d-flex flex-column">
                    <div className="red-step-badge mb-3">03</div>
                    <h5 className="fw-bold text-warm-dark mb-2">Medical Pre-Screening</h5>
                    <p className="text-warm-muted small mb-0 lh-base">
                      Upon accepting an invitation, the donor completes a standardized health checklist reviewed by certified hospital staff before collection.
                    </p>
                  </div>
                </TiltCard>
              </ScrollReveal>
            </div>

            <div className="col-md-6 col-lg-3">
              <ScrollReveal animation="fade-up" delay={350} className="h-100">
                <TiltCard maxTilt={5} scale={1.02} className="h-100">
                  <div className="p-4 card-warm-friendly h-100 d-flex flex-column">
                    <div className="red-step-badge mb-3">04</div>
                    <h5 className="fw-bold text-warm-dark mb-2">Safe Hospital Collection</h5>
                    <p className="text-warm-muted small mb-0 lh-base">
                      The hospital executes clinical collection, updates donation records, resets cooldown intervals, and fulfills the patient's critical need.
                    </p>
                  </div>
                </TiltCard>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BLOOD GROUP COMPATIBILITY MATRIX */}
      <section className="py-5 py-lg-6 bg-white border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
        <div className="container py-2">
          <ScrollReveal animation="fade-up">
            <div className="text-center mx-auto mb-4" style={{ maxWidth: '640px' }}>
              <h2 className="fw-bold text-warm-dark mb-2">Blood Group Compatibility</h2>
              <p className="text-warm-muted small">
                Select any blood group below to inspect safe transfusion compatibility and recipient matches.
              </p>
            </div>

            {/* Blood Group Selectors */}
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
              {BLOOD_GROUPS.map((bg) => (
                <button
                  key={bg}
                  type="button"
                  className={`btn btn-sm px-3.5 py-1.5 fw-bold rounded-pill blood-group-chip ${
                    selectedBloodGroup === bg 
                      ? 'btn-warm-crimson active shadow-xs' 
                      : 'btn-warm-outline'
                  }`}
                  style={{ minWidth: '60px' }}
                  onClick={() => setSelectedBloodGroup(bg)}
                >
                  {bg}
                </button>
              ))}
            </div>

            {/* Compatibility Details Card with Crossfade */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedBloodGroup}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="card-warm-friendly p-4 p-md-5 mx-auto"
                style={{ maxWidth: '860px' }}
              >
                <div className="row align-items-center g-4">
                  <div className="col-md-4 text-center text-md-start border-end-md">
                    <span 
                      className="badge rounded-pill px-2.5 py-1 small fw-bold mb-2"
                      style={{ backgroundColor: 'var(--warm-crimson-soft)', color: 'var(--warm-crimson)', border: '1px solid var(--warm-crimson-border)' }}
                    >
                      {compat.type}
                    </span>
                    <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-3 my-2">
                      <span className="blood-badge-pill" style={{ width: '56px', height: '56px', fontSize: '1.4rem' }}>
                        {selectedBloodGroup}
                      </span>
                      <div>
                        <h5 className="fw-bold text-warm-dark mb-0">Type {selectedBloodGroup}</h5>
                        <small className="text-warm-muted">ABO &bull; Rh Factor</small>
                      </div>
                    </div>
                    <p className="text-warm-muted small mb-0 mt-3" style={{ lineHeight: '1.6' }}>
                      {compat.description}
                    </p>
                  </div>

                  <div className="col-md-8">
                    <div className="row g-3">
                      <div className="col-sm-6">
                        <div className="p-3 bg-light rounded-3 border h-100 hover-lift-sm" style={{ borderColor: 'var(--warm-border)' }}>
                          <div className="d-flex align-items-center gap-1.5 mb-2">
                            <BsDropletFill className="text-danger" size={14} />
                            <strong className="text-warm-dark small text-uppercase">Can Donate To:</strong>
                          </div>
                          <div className="d-flex flex-wrap gap-1.5 mt-2">
                            {compat.canGiveTo.map((target) => (
                              <span 
                                key={target} 
                                className="badge bg-danger text-white px-2 py-1 rounded small fw-bold shadow-xs"
                              >
                                {target}
                              </span>
                            ))}
                          </div>
                          <small className="text-warm-muted d-block mt-2" style={{ fontSize: '11px' }}>
                            Compatible with {compat.canGiveTo.length} of 8 serotypes.
                          </small>
                        </div>
                      </div>

                      <div className="col-sm-6">
                        <div className="p-3 bg-light rounded-3 border h-100 hover-lift-sm" style={{ borderColor: 'var(--warm-border)' }}>
                          <div className="d-flex align-items-center gap-1.5 mb-2">
                            <BsHeartPulseFill className="text-success" size={14} />
                            <strong className="text-warm-dark small text-uppercase">Can Receive From:</strong>
                          </div>
                          <div className="d-flex flex-wrap gap-1.5 mt-2">
                            {compat.canReceiveFrom.map((source) => (
                              <span 
                                key={source} 
                                className="badge bg-success text-white px-2 py-1 rounded small fw-bold shadow-xs"
                              >
                                {source}
                              </span>
                            ))}
                          </div>
                          <small className="text-warm-muted d-block mt-2" style={{ fontSize: '11px' }}>
                            Compatible with {compat.canReceiveFrom.length} of 8 serotypes.
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. LIVE EMERGENCY BLOOD REQUESTS */}
      <section className="py-5 py-lg-6 bg-warm-canvas border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
        <div className="container py-2">
          <ScrollReveal animation="fade-up">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
              <div>
                <h2 className="fw-bold text-warm-dark mb-1">Emergency Blood Requests</h2>
                <p className="text-warm-muted mb-0 small">
                  Verified hospital and patient requests actively seeking matched voluntary donors.
                </p>
              </div>
              <Link 
                to="/find-donors" 
                className="btn btn-warm-outline btn-sm rounded-pill mt-3 mt-md-0 fw-semibold px-3 py-1.5 shadow-xs"
              >
                Open Full Live Map <BsArrowRight size={12} className="ms-1" />
              </Link>
            </div>
          </ScrollReveal>

          {loadingRequests ? (
            <div className="text-center py-5">
              <div className="spinner-border text-danger spinner-border-sm" role="status" />
              <div className="small text-warm-muted mt-2">Loading active requests from database...</div>
            </div>
          ) : openRequests.length === 0 ? (
            <div className="p-4 p-md-5 card-warm-friendly text-center my-3">
              <BsCheckCircleFill className="text-success mb-2" size={30} />
              <h5 className="fw-bold text-warm-dark mb-1">No Pending Emergency Demands</h5>
              <p className="text-warm-muted small mb-0" style={{ maxWidth: '480px', margin: '0 auto' }}>
                All current hospital requests have matched donors. Register and enable live location to be notified immediately when a new emergency emerges.
              </p>
            </div>
          ) : (
            <div className="row g-3">
              {openRequests.map((req, idx) => (
                <div key={req.id || req._id} className="col-md-6 col-lg-3">
                  <ScrollReveal animation="fade-up" delay={idx * 80} className="h-100">
                    <div className={`card-warm-friendly p-3.5 h-100 d-flex flex-column ${req.urgency === 'EMERGENCY' ? 'urgent-pulse-indicator' : ''}`}>
                      <div className="d-flex justify-content-between align-items-center mb-2.5">
                        <span className="blood-badge-pill" style={{ width: '38px', height: '38px', fontSize: '1rem' }}>
                          {req.bloodGroup}
                        </span>
                        <UrgencyBadge urgency={req.urgency} />
                      </div>
                      
                      <h6 className="fw-bold mb-1 text-warm-dark text-truncate">
                        {req.patientName || 'Emergency Patient'}
                      </h6>
                      
                      <div className="text-warm-muted small mb-1 d-flex align-items-center gap-1.5">
                        <BsHospital className="text-secondary flex-shrink-0" size={13} />
                        <span className="text-truncate">{req.hospitalName}</span>
                      </div>
                      
                      <div className="text-warm-muted small mb-3 d-flex align-items-center gap-1.5">
                        <BsGeoAltFill className="text-danger flex-shrink-0" size={13} />
                        <span className="text-truncate">
                          {req.city}{req.state ? `, ${req.state}` : ''} &bull; <strong className="text-warm-dark">{req.unitsRequired} Unit(s)</strong>
                        </span>
                      </div>

                      <div className="mt-auto pt-2.5 border-top d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--warm-border)' }}>
                        <StatusBadge status={req.status} />
                        <Link 
                          to={user?.role === 'DONOR' ? `/donor/available-requests` : `/requests/${req.id || req._id}`} 
                          className="btn btn-sm btn-warm-outline px-2.5 py-1 small fw-semibold"
                        >
                          {user?.role === 'DONOR' ? 'Respond' : 'Details'}
                        </Link>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 8. CLINICAL TRUST & SAFETY STANDARDS */}
      <section className="py-5 py-lg-6 bg-white border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
        <div className="container py-2">
          <ScrollReveal animation="fade-up">
            <div className="text-center mx-auto mb-5" style={{ maxWidth: '640px' }}>
              <h2 className="fw-bold text-warm-dark mb-2">Clinical Standards &amp; Safety Protocols</h2>
              <p className="text-warm-muted small">
                Engineered with strict medical guidelines to ensure voluntary donor welfare and rapid emergency fulfillment.
              </p>
            </div>
          </ScrollReveal>

          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <ScrollReveal animation="fade-up" delay={50} className="h-100">
                <div className="p-4 card-warm-friendly h-100">
                  <div className="d-flex align-items-center gap-2.5 mb-2.5">
                    <span className="rounded-circle p-2 bg-danger-subtle text-danger">
                      <BsGeoAltFill size={16} />
                    </span>
                    <h6 className="fw-bold text-warm-dark mb-0">Proximity Radius Matching</h6>
                  </div>
                  <p className="text-warm-muted small mb-0 lh-base">
                    Automated algorithms match donors within 5 km to 50 km for arrival at hospital blood banks in under 15 minutes.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="col-md-6 col-lg-4">
              <ScrollReveal animation="fade-up" delay={100} className="h-100">
                <div className="p-4 card-warm-friendly h-100">
                  <div className="d-flex align-items-center gap-2.5 mb-2.5">
                    <span className="rounded-circle p-2 bg-danger-subtle text-danger">
                      <BsShieldCheck size={16} />
                    </span>
                    <h6 className="fw-bold text-warm-dark mb-0">Privacy-First Architecture</h6>
                  </div>
                  <p className="text-warm-muted small mb-0 lh-base">
                    Coordinates are masked with 250m safe perimeter circles. Phone numbers stay private behind authorized hospital requests.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="col-md-6 col-lg-4">
              <ScrollReveal animation="fade-up" delay={150} className="h-100">
                <div className="p-4 card-warm-friendly h-100">
                  <div className="d-flex align-items-center gap-2.5 mb-2.5">
                    <span className="rounded-circle p-2 bg-danger-subtle text-danger">
                      <BsHeartPulseFill size={16} />
                    </span>
                    <h6 className="fw-bold text-warm-dark mb-0">Verified Pre-Screening</h6>
                  </div>
                  <p className="text-warm-muted small mb-0 lh-base">
                    Standardized medical declaration checklists are validated by hospital officers before clinical appointment scheduling.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="col-md-6 col-lg-4">
              <ScrollReveal animation="fade-up" delay={200} className="h-100">
                <div className="p-4 card-warm-friendly h-100">
                  <div className="d-flex align-items-center gap-2.5 mb-2.5">
                    <span className="rounded-circle p-2 bg-danger-subtle text-danger">
                      <BsHospital size={16} />
                    </span>
                    <h6 className="fw-bold text-warm-dark mb-0">Hospital Certified Records</h6>
                  </div>
                  <p className="text-warm-muted small mb-0 lh-base">
                    Every donation generates an official digital certificate and logs verified units into the national transfusion registry.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="col-md-6 col-lg-4">
              <ScrollReveal animation="fade-up" delay={250} className="h-100">
                <div className="p-4 card-warm-friendly h-100">
                  <div className="d-flex align-items-center gap-2.5 mb-2.5">
                    <span className="rounded-circle p-2 bg-danger-subtle text-danger">
                      <BsDropletFill size={16} />
                    </span>
                    <h6 className="fw-bold text-warm-dark mb-0">100% Sterile Equipment</h6>
                  </div>
                  <p className="text-warm-muted small mb-0 lh-base">
                    All needles, tubing, and blood collection bags are single-use, factory-sterile, and safely incinerated after collection.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="col-md-6 col-lg-4">
              <ScrollReveal animation="fade-up" delay={300} className="h-100">
                <div className="p-4 card-warm-friendly h-100">
                  <div className="d-flex align-items-center gap-2.5 mb-2.5">
                    <span className="rounded-circle p-2 bg-danger-subtle text-danger">
                      <BsCalendarCheckFill size={16} />
                    </span>
                    <h6 className="fw-bold text-warm-dark mb-0">90-Day Health Cooldown</h6>
                  </div>
                  <p className="text-warm-muted small mb-0 lh-base">
                    Strict recovery enforcement protects donor red blood cell volume and iron ferritin reserves from premature re-donation.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS (FAQ) */}
      <section className="py-5 py-lg-6 bg-warm-canvas border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
        <div className="container py-2">
          <ScrollReveal animation="fade-up">
            <div className="text-center mx-auto mb-5" style={{ maxWidth: '640px' }}>
              <h2 className="fw-bold text-warm-dark mb-2">Frequently Asked Questions</h2>
              <p className="text-warm-muted small">
                Common questions on donor eligibility, safety standards, and location matching.
              </p>
            </div>
          </ScrollReveal>

          <div className="mx-auto" style={{ maxWidth: '780px' }}>
            <div className="d-flex flex-column gap-3">
              {FAQS.map((faq, idx) => (
                <ScrollReveal key={idx} animation="fade-up" delay={idx * 60}>
                  <div 
                    className="p-3.5 transition-all shadow-xs hover-lift"
                    style={{
                      borderRadius: '16px',
                      backgroundColor: openFaq === idx ? '#FFFFFF' : '#FFFFFF',
                      border: openFaq === idx ? '1px solid var(--warm-crimson-border)' : '1px solid var(--warm-border)',
                      boxShadow: openFaq === idx ? 'var(--warm-shadow-md)' : 'var(--warm-shadow-sm)'
                    }}
                  >
                    <button
                      type="button"
                      className="btn btn-link text-decoration-none w-100 text-start p-0 d-flex justify-content-between align-items-center text-warm-dark fw-bold"
                      onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    >
                      <span className="fs-6 d-flex align-items-center gap-2">
                        <i className={`bi bi-question-circle ${openFaq === idx ? 'text-warm-crimson' : 'text-warm-muted'}`}></i>
                        {faq.q}
                      </span>
                      {openFaq === idx ? <BsChevronUp size={14} className="text-warm-crimson flex-shrink-0 ms-2" /> : <BsChevronDown size={14} className="text-warm-muted flex-shrink-0 ms-2" />}
                    </button>
                    <AnimatePresence initial={false}>
                      {openFaq === idx && (
                        <motion.div
                          key="faq-content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div className="pt-2.5 mt-2 border-top text-warm-muted small lh-base" style={{ borderColor: 'var(--warm-border)' }}>
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. 24/7 HELPLINE & CONTACT CALLOUT */}
      <section className="py-5 bg-white border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
        <div className="container">
          <ScrollReveal animation="fade-up">
            <div 
              className="p-4 p-md-5 border shadow-sm hover-lift transition-all" 
              style={{ 
                borderRadius: '20px', 
                backgroundColor: 'var(--warm-crimson-soft)', 
                borderColor: 'var(--warm-crimson-border)' 
              }}
            >
              <div className="row align-items-center g-4">
                <div className="col-lg-8">
                  <h3 className="fw-bold text-warm-dark mb-2">Need Immediate Emergency Coordination?</h3>
                  <p className="text-warm-muted small mb-3" style={{ maxWidth: '600px' }}>
                    Our clinical response team is on standby 24 hours a day, 7 days a week. For critical hospital transfusions or emergency donor dispatch, call our toll-free hotline.
                  </p>
                  <div className="d-flex flex-wrap align-items-center gap-3">
                    <a href="tel:180012025663" className="btn btn-warm-crimson fw-bold px-4 py-2.5 rounded-pill d-inline-flex align-items-center gap-2 shadow-sm">
                      <BsTelephoneFill size={14} /> 1800-120-BLOOD
                    </a>
                    <Link to="/contact" className="btn btn-warm-outline fw-semibold px-4 py-2.5 rounded-pill d-inline-flex align-items-center gap-2">
                      <BsEnvelopeFill size={14} /> Send a Message &rarr;
                    </Link>
                  </div>
                </div>

                <div className="col-lg-4 text-lg-end">
                  <div className="p-3 bg-white rounded-3 border text-start" style={{ borderColor: 'var(--warm-border)' }}>
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <span className="badge bg-success rounded-pill p-1 pulse-dot" />
                      <strong className="text-warm-dark small">National Transfusion Desk</strong>
                    </div>
                    <small className="text-warm-muted d-block mb-1">
                      Emergency response time: <strong>&lt; 15 minutes</strong>
                    </small>
                    <small className="text-warm-muted d-block">
                      Coverage: <strong>All Indian States &amp; UTs</strong>
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 11. FINAL ACTION CTA BANNER */}
      <section className="py-5 cta-banner-mild-red">
        <div className="container py-3 text-center position-relative" style={{ maxWidth: '720px', zIndex: 1 }}>
          <h2 className="fw-bold text-warm-dark mb-2">Be Ready to Save a Life in Your City.</h2>
          <p className="text-warm-muted mb-4 small" style={{ lineHeight: '1.65' }}>
            Join thousands of voluntary donors and accredited hospital networks on Lifeline. It takes only 15 minutes to donate blood.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link to="/register" className="btn btn-warm-crimson btn-lg px-4 py-2.5 fw-semibold shadow-sm">
              Register as Donor
            </Link>
            <Link to="/find-donors" className="btn btn-warm-outline btn-lg px-4 py-2.5 fw-semibold rounded-pill">
              Locate Nearby Donors
            </Link>
          </div>
          <div className="pt-4">
            <DisclaimerAlert />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
