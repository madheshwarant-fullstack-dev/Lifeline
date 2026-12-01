import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { donorService } from '../../services/donorService';
import { donationService } from '../../services/donationService';
import { useAuth } from '../../context/AuthContext';
import { useWebSocket } from '../../context/WebSocketContext';
import StatusBadge from '../../components/common/StatusBadge';
import UrgencyBadge from '../../components/common/UrgencyBadge';
import DisclaimerAlert from '../../components/common/DisclaimerAlert';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import AnimatedCounter from '../../components/common/AnimatedCounter';
import { SkeletonDashboard } from '../../components/common/LoadingSkeleton';
import BloodDrop3D from '../../components/3d/BloodDrop3D';
import TiltCard from '../../components/3d/TiltCard';
import { 
  BsDropletFill, 
  BsHeartPulseFill, 
  BsCalendarCheckFill, 
  BsCheckCircleFill, 
  BsXCircleFill, 
  BsGeoAltFill, 
  BsCheckLg, 
  BsXLg,
  BsTelephoneFill,
  BsEnvelopeFill,
  BsPencilSquare,
  BsClockHistory,
  BsShieldCheck,
  BsHospital,
  BsCalendarFill,
  BsFileEarmarkMedical,
  BsClipboard2PulseFill,
  BsBroadcast,
  BsLockFill,
  BsStopCircleFill,
  BsArrowRepeat,
  BsInfoCircleFill,
  BsExclamationTriangleFill,
  BsPersonBadge
} from 'react-icons/bs';

const COMPATIBILITY_MAP = {
  'O-': { canDonateTo: 'All Groups (Universal Donor)', tag: 'Universal Red Cell Donor' },
  'O+': { canDonateTo: 'O+, A+, B+, AB+', tag: 'Compatible with 4 Groups' },
  'A-': { canDonateTo: 'A-, A+, AB-, AB+', tag: 'Compatible with 4 Groups' },
  'A+': { canDonateTo: 'A+, AB+', tag: 'Compatible with A+, AB+' },
  'B-': { canDonateTo: 'B-, B+, AB-, AB+', tag: 'Compatible with 4 Groups' },
  'B+': { canDonateTo: 'B+, AB+', tag: 'Compatible with B+, AB+' },
  'AB-': { canDonateTo: 'AB-, AB+', tag: 'Targeted Plasma Donor' },
  'AB+': { canDonateTo: 'AB+ Only', tag: 'Universal Plasma Donor' },
};

const DonorDashboard = () => {
  const { user } = useAuth();
  const { connected: wsConnected, subscribe } = useWebSocket();

  const [dashboardData, setDashboardData] = useState(null);
  const [recentDonations, setRecentDonations] = useState([]);
  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionMessage, setActionMessage] = useState('');
  const [actionError, setActionError] = useState('');
  const [acceptedRequestId, setAcceptedRequestId] = useState(null);

  // Filter state for requests table
  const [requestFilter, setRequestFilter] = useState('ALL'); // 'ALL' | 'EMERGENCY'

  // Live GPS state
  const [sharingGps, setSharingGps] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsAccuracy, setGpsAccuracy] = useState(null);
  const [lastGpsSync, setLastGpsSync] = useState(null);
  const [gpsError, setGpsError] = useState('');
  const [gpsFeedback, setGpsFeedback] = useState('');

  // Confirmation dialog for accepting/declining requests
  const [confirmDialog, setConfirmDialog] = useState(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const fetchDashboard = useCallback(async () => {
    try {
      const [dashRes, donRes, invRes] = await Promise.all([
        donorService.getDonorDashboard(),
        donationService.getDonations().catch(() => ({ data: [] })),
        donorService.getInvitations().catch(() => ({ data: { invitations: [] } }))
      ]);

      if (dashRes && dashRes.data) {
        setDashboardData(dashRes.data);
        const donorObj = dashRes.data.donor || {};
        setSharingGps(Boolean(donorObj.locationSharingEnabled));
        if (donorObj.lastLocationUpdatedAt) {
          setLastGpsSync(donorObj.lastLocationUpdatedAt);
        }
      }
      if (donRes && donRes.data) {
        setRecentDonations(donRes.data.slice(0, 5));
      }
      if (invRes && (invRes.data?.invitations || invRes.invitations)) {
        setInvitations(invRes.data?.invitations || invRes.invitations || []);
      }
    } catch (err) {
      console.error('Failed loading donor dashboard:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // Real-time WebSocket updates
  useEffect(() => {
    const unsubInvite = subscribe('request_invitation', () => {
      fetchDashboard();
    });
    const unsubStatus = subscribe('request_status_updated', () => {
      fetchDashboard();
    });
    return () => {
      unsubInvite();
      unsubStatus();
    };
  }, [subscribe, fetchDashboard]);

  const donor = dashboardData?.donor || user?.donorProfile || {};
  const isEligible = dashboardData?.isEligible;
  const daysUntilEligible = dashboardData?.daysUntilEligible || 0;
  const nearbyRequests = dashboardData?.nearbyRequests || [];
  const activeAcceptedRequests = dashboardData?.activeAcceptedRequests || [];

  const bloodGroupKey = donor.bloodGroup || user?.bloodGroup || 'O+';
  const compatInfo = COMPATIBILITY_MAP[bloodGroupKey] || { canDonateTo: 'Matched Patients', tag: 'Voluntary Donor' };

  // Filtered requests
  const filteredRequests = useMemo(() => {
    if (requestFilter === 'EMERGENCY') {
      return nearbyRequests.filter((r) => r.urgency === 'EMERGENCY');
    }
    return nearbyRequests;
  }, [nearbyRequests, requestFilter]);

  const emergencyCount = useMemo(() => {
    return nearbyRequests.filter((r) => r.urgency === 'EMERGENCY').length;
  }, [nearbyRequests]);

  // One-click availability toggle
  const handleToggleAvailability = async (newVal) => {
    try {
      setActionMessage('');
      setActionError('');
      await donorService.setAvailability(newVal);
      setActionMessage(`Your status is now ${newVal ? 'Available for emergency blood requests' : 'Currently off-duty'}.`);
      fetchDashboard();
    } catch (err) {
      setActionError(err.response?.data?.message || 'Failed to update availability status.');
    }
  };

  // GPS Sharing Handlers
  const handleStartGps = () => {
    setGpsError('');
    setGpsFeedback('');

    if (!navigator?.geolocation) {
      setGpsError('Browser Geolocation is not supported on this device.');
      return;
    }

    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude: lat, longitude: lng, accuracy } = pos.coords;
          const res = await donorService.setLocationSharing({
            enabled: true,
            consent: true,
            lat,
            lng
          });
          setSharingGps(true);
          setLastGpsSync(new Date().toISOString());
          if (accuracy) setGpsAccuracy(Math.round(accuracy));
          setGpsFeedback('Live GPS active. Safe perimeter masking (~250m) is protecting your precise location.');
          fetchDashboard();
        } catch (err) {
          setGpsError(err?.response?.data?.detail || 'Failed to start live GPS location sharing.');
        } finally {
          setGpsLoading(false);
        }
      },
      (err) => {
        setGpsLoading(false);
        if (err.code === 1) {
          setGpsError('GPS permission denied. Please allow location access in your browser settings.');
        } else {
          setGpsError('Unable to acquire GPS signal. Please check device location settings.');
        }
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };

  const handleStopGps = async () => {
    setGpsLoading(true);
    setGpsError('');
    setGpsFeedback('');
    try {
      await donorService.setLocationSharing({ enabled: false, consent: false });
      setSharingGps(false);
      setGpsAccuracy(null);
      setGpsFeedback('Live location sharing disabled. Stored GPS coordinates cleared.');
      fetchDashboard();
    } catch (err) {
      setGpsError(err?.response?.data?.detail || 'Failed to disable GPS location sharing.');
    } finally {
      setGpsLoading(false);
    }
  };

  // Respond to Request
  const handleRespond = (req, action) => {
    setConfirmDialog({
      requestId: req.id,
      patientName: req.patientName,
      hospitalName: req.hospitalName,
      bloodGroup: req.bloodGroup,
      units: req.unitsRequired,
      action
    });
  };

  const executeRespond = async () => {
    if (!confirmDialog) return;
    setConfirmLoading(true);
    setActionMessage('');
    setActionError('');
    try {
      const res = await donorService.respondToRequest(confirmDialog.requestId, confirmDialog.action);
      if (confirmDialog.action === 'ACCEPT') {
        setAcceptedRequestId(confirmDialog.requestId);
        setActionMessage(`You accepted the request for ${confirmDialog.patientName} at ${confirmDialog.hospitalName}. Please complete the pre-donation health screening.`);
      } else {
        setActionMessage(res.message || 'Request declined.');
      }
      setConfirmDialog(null);
      fetchDashboard();
    } catch (err) {
      setActionError(err.response?.data?.message || err.response?.data?.detail || 'Could not record response.');
      setConfirmDialog(null);
    } finally {
      setConfirmLoading(false);
    }
  };

  if (loading) {
    return <SkeletonDashboard />;
  }

  return (
    <div className="donor-dashboard py-2">
      {/* 1. TOP HEADER - WARM & COMPASSIONATE */}
      <div className="card-warm-friendly p-4 mb-4">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-start align-items-lg-center gap-3">
          <div className="d-flex align-items-center gap-3">
            <div className="flex-shrink-0" title={`Blood Group ${bloodGroupKey}`}>
              <BloodDrop3D size={58} bloodGroup={bloodGroupKey} interactive={true} />
            </div>
            <div>
              <div className="d-flex flex-wrap align-items-center gap-2 mb-1.5">
                <h2 className="fw-bold text-warm-dark mb-0" style={{ fontSize: '1.6rem', letterSpacing: '-0.02em' }}>
                  {donor.name || user?.name}
                </h2>
                <span className="badge badge-warm-crimson px-2.5 py-1 text-uppercase" style={{ fontSize: '11px', letterSpacing: '0.04em' }}>
                  {bloodGroupKey} Voluntary Donor
                </span>
                <span className="badge badge-warm-sage px-2.5 py-1" style={{ fontSize: '11px' }}>
                  <BsCheckCircleFill className="me-1" size={10} /> Verified Donor
                </span>
              </div>
              <p className="text-warm-muted small mb-0 d-flex flex-wrap align-items-center gap-2">
                <span>
                  <BsGeoAltFill className="text-danger me-1" size={11} />
                  {donor.city || user?.city || 'City not set'}{donor.state || user?.state ? `, ${donor.state || user?.state}` : ''}
                </span>
                <span>•</span>
                <span>
                  <BsTelephoneFill className="text-secondary me-1" size={11} />
                  {donor.phone || user?.phone || 'No phone'}
                </span>
              </p>
            </div>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2.5">
            {/* Single Prominent Availability Switch */}
            <div className={`d-flex align-items-center gap-2 px-3 py-1.5 rounded-pill border ${donor.availability ? 'bg-success-subtle border-success-subtle' : 'bg-light border-secondary-subtle'}`}>
              <span className={`small fw-bold d-flex align-items-center gap-1.5 ${donor.availability ? 'text-success' : 'text-secondary'}`} style={{ fontSize: '12px' }}>
                <span className={`rounded-circle d-inline-block ${donor.availability ? 'bg-success' : 'bg-secondary'}`} style={{ width: 8, height: 8 }} />
                {donor.availability ? 'Active / Available' : 'Off-Duty'}
              </span>
              <button
                type="button"
                className={`btn btn-xs rounded-pill fw-bold px-2.5 py-0.5 ${donor.availability ? 'btn-outline-danger' : 'btn-success text-white'}`}
                style={{ fontSize: '11px' }}
                onClick={() => handleToggleAvailability(!donor.availability)}
              >
                {donor.availability ? 'Turn Off' : 'Turn On'}
              </button>
            </div>

            <Link
              to="/donor/profile"
              className="btn btn-warm-outline btn-sm px-3.5 py-2 d-inline-flex align-items-center gap-1.5"
            >
              <BsPencilSquare size={12} /> Profile
            </Link>

            <Link
              to="/donor/available-requests"
              className="btn btn-warm-crimson btn-sm px-4 py-2 d-inline-flex align-items-center gap-1.5"
            >
              <BsDropletFill size={12} /> Find Requests
            </Link>
          </div>
        </div>
      </div>

      {/* FEEDBACK ALERTS */}
      {actionMessage && (
        <div className="alert alert-success alert-dismissible fade show small py-3 mb-4 shadow-sm border-0 border-start border-success border-4 rounded-3" role="alert">
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2">
            <div className="d-flex align-items-center gap-2">
              <BsCheckCircleFill className="text-success flex-shrink-0 fs-5" /> 
              <span className="text-dark fw-medium">{actionMessage}</span>
            </div>
            {acceptedRequestId && (
              <Link 
                to={`/donor/screening/${acceptedRequestId}`} 
                className="btn btn-warm-crimson btn-sm px-3.5 py-1.5 flex-shrink-0 d-inline-flex align-items-center gap-1"
              >
                <BsHeartPulseFill size={13} /> Proceed to Screening &rarr;
              </Link>
            )}
          </div>
          <button type="button" className="btn-close py-2.5" onClick={() => { setActionMessage(''); setAcceptedRequestId(null); }} />
        </div>
      )}

      {actionError && (
        <div className="alert alert-danger alert-dismissible fade show small py-2.5 mb-4 shadow-sm rounded-3" role="alert">
          <BsXCircleFill className="me-2 text-danger" /> {actionError}
          <button type="button" className="btn-close py-2.5" onClick={() => setActionError('')} />
        </div>
      )}

      {/* 2. AT-A-GLANCE 4-METRIC OVERVIEW ROW */}
      <div className="row g-3 mb-4">
        {/* Metric 1: Blood Group Serology */}
        <div className="col-12 col-sm-6 col-lg-3">
          <TiltCard maxTilt={5} scale={1.02} className="h-100">
            <div className="card-warm-friendly p-3.5 h-100 d-flex flex-column justify-content-between">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <small className="text-warm-muted text-uppercase fw-bold d-block" style={{ fontSize: '10px', letterSpacing: '0.6px' }}>Blood Group</small>
                  <h3 className="fw-bold text-warm-dark mb-0 mt-1">{bloodGroupKey}</h3>
                </div>
                <span className="rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: 42, height: 42, backgroundColor: 'var(--warm-crimson-soft)', color: 'var(--warm-crimson)' }}>
                  <BsDropletFill size={18} />
                </span>
              </div>
              <div className="mt-2 pt-2 border-top" style={{ borderColor: 'var(--warm-border)' }}>
                <small className="text-warm-muted d-block text-truncate" style={{ fontSize: '11px' }} title={compatInfo.canDonateTo}>
                  <strong className="text-warm-dark">Give to:</strong> {compatInfo.canDonateTo}
                </small>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Metric 2: Donation Eligibility */}
        <div className="col-12 col-sm-6 col-lg-3">
          <TiltCard maxTilt={5} scale={1.02} className="h-100">
            <div className="card-warm-friendly p-3.5 h-100 d-flex flex-column justify-content-between">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <small className="text-warm-muted text-uppercase fw-bold d-block" style={{ fontSize: '10px', letterSpacing: '0.6px' }}>Eligibility Status</small>
                  <h5 className={`fw-bold mb-0 mt-1.5 ${isEligible ? 'text-success' : 'text-warning'}`}>
                    {isEligible ? 'Eligible Now' : `Cooldown (${daysUntilEligible}d)`}
                  </h5>
                </div>
                <span className={`rounded-circle p-2 d-flex align-items-center justify-content-center ${isEligible ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'}`} style={{ width: 42, height: 42 }}>
                  <BsHeartPulseFill size={18} />
                </span>
              </div>
              <div className="mt-2 pt-2 border-top" style={{ borderColor: 'var(--warm-border)' }}>
                <small className="text-warm-muted" style={{ fontSize: '11px' }}>
                  {isEligible ? 'Cleared for clinical donation' : '90-day clinical recovery cycle'}
                </small>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Metric 3: Total Completed Donations */}
        <div className="col-12 col-sm-6 col-lg-3">
          <TiltCard maxTilt={5} scale={1.02} className="h-100">
            <div className="card-warm-friendly p-3.5 h-100 d-flex flex-column justify-content-between">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <small className="text-warm-muted text-uppercase fw-bold d-block" style={{ fontSize: '10px', letterSpacing: '0.6px' }}>Lifetime Donations</small>
                  <h3 className="fw-bold text-warm-dark mb-0 mt-1">
                    <AnimatedCounter value={dashboardData?.totalDonations || 0} />
                  </h3>
                </div>
                <span className="rounded-circle p-2 bg-primary-subtle text-primary d-flex align-items-center justify-content-center" style={{ width: 42, height: 42 }}>
                  <BsCalendarCheckFill size={18} />
                </span>
              </div>
              <div className="mt-2 pt-2 border-top" style={{ borderColor: 'var(--warm-border)' }}>
                <small className="text-warm-muted" style={{ fontSize: '11px' }}>
                  ~<AnimatedCounter value={(dashboardData?.totalDonations || 0) * 3} /> lives directly impacted
                </small>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Metric 4: Medical Clearance */}
        <div className="col-12 col-sm-6 col-lg-3">
          <TiltCard maxTilt={5} scale={1.02} className="h-100">
            <div className="card-warm-friendly p-3.5 h-100 d-flex flex-column justify-content-between">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <small className="text-warm-muted text-uppercase fw-bold d-block" style={{ fontSize: '10px', letterSpacing: '0.6px' }}>Medical Review</small>
                  <h5 className="fw-bold text-warm-dark mb-0 mt-1.5" style={{ fontSize: '1rem' }}>
                    {donor.medicalReviewStatus === 'VERIFIED' ? (
                      <span className="text-success d-inline-flex align-items-center gap-1">
                        <BsCheckCircleFill size={12} /> Verified Clear
                      </span>
                    ) : donor.medicalReviewStatus === 'REQUIRES_ASSESSMENT' ? (
                      <span className="text-warning">Assessment Req.</span>
                    ) : (
                      <span className="text-secondary">Pending Review</span>
                    )}
                  </h5>
                </div>
                <span className="rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: 42, height: 42, backgroundColor: 'var(--warm-sage-soft)', color: 'var(--warm-sage)' }}>
                  <BsShieldCheck size={18} />
                </span>
              </div>
              <div className="mt-2 pt-2 border-top d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--warm-border)' }}>
                <small className="text-warm-muted" style={{ fontSize: '11px' }}>
                  Declaration: {donor.healthDeclaration ? 'Signed' : 'Pending'}
                </small>
                <Link to="/donor/profile" className="text-danger small fw-semibold text-decoration-none" style={{ fontSize: '11px' }}>
                  View &rarr;
                </Link>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>

      {/* 3. ACTIVE COMMITMENTS CALLOUT BANNER (Rendered when donor accepted a request) */}
      {activeAcceptedRequests.length > 0 && (
        <div className="card-warm-friendly mb-4 overflow-hidden" style={{ border: '1.5px solid var(--warm-crimson-border)' }}>
          <div className="py-2.5 px-3.5 border-bottom d-flex justify-content-between align-items-center" style={{ backgroundColor: 'var(--warm-crimson-soft)', borderColor: 'var(--warm-crimson-border)' }}>
            <div className="d-flex align-items-center gap-2">
              <span className="rounded-circle p-1.5 text-white d-flex align-items-center justify-content-center" style={{ backgroundColor: 'var(--warm-crimson)', width: 24, height: 24 }}>
                <BsHeartPulseFill size={12} />
              </span>
              <strong className="text-danger fw-bold small text-uppercase tracking-wider">
                Active Blood Donation Commitment ({activeAcceptedRequests.length})
              </strong>
            </div>
            <span className="badge badge-warm-crimson px-2.5 py-1" style={{ fontSize: '11px' }}>
              Action Required
            </span>
          </div>

          <div className="p-3.5 bg-white">
            <div className="d-flex flex-column gap-3">
              {activeAcceptedRequests.map((req) => {
                const isScreeningPending = !req.hasScreening || req.screeningStatus === 'NOT_SUBMITTED';
                const isAwaitingReview = req.screeningStatus === 'AWAITING_REVIEW' || req.status === 'SCREENING_SUBMITTED';
                const isApproved = req.screeningStatus === 'APPROVED' || req.status === 'SCHEDULED';

                return (
                  <div key={req.id} className="p-3.5 rounded-3 border d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3" style={{ backgroundColor: 'var(--warm-canvas)', borderColor: 'var(--warm-border)' }}>
                    <div className="d-flex align-items-center gap-3">
                      <span className="blood-badge-pill flex-shrink-0" style={{ width: 44, height: 44, fontSize: '1.1rem', backgroundColor: 'var(--warm-crimson-soft)', color: 'var(--warm-crimson)', border: '1.5px solid var(--warm-crimson-border)' }}>
                        {req.bloodGroup}
                      </span>
                      <div>
                        <div className="d-flex flex-wrap align-items-center gap-2">
                          <strong className="text-warm-dark fs-6">{req.patientName}</strong>
                          <UrgencyBadge urgency={req.urgency} />
                          <StatusBadge status={req.status} />
                        </div>
                        <div className="text-warm-muted small mt-0.5">
                          <BsHospital className="me-1 text-secondary" /> {req.hospitalName}, {req.city} • Units: <strong className="text-warm-dark">{req.unitsRequired}</strong> • Required Date: <strong className="text-warm-dark">{req.requiredDate}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      {isScreeningPending && (
                        <Link 
                          to={`/donor/screening/${req.id}`} 
                          className="btn btn-warm-crimson btn-sm px-3.5 py-2 d-inline-flex align-items-center gap-1.5"
                        >
                          <BsHeartPulseFill size={13} /> Complete Health Screening &rarr;
                        </Link>
                      )}
                      {isAwaitingReview && (
                        <Link 
                          to={`/donor/screening/${req.id}`} 
                          className="btn btn-outline-info btn-sm px-3.5 py-2 rounded-pill d-inline-flex align-items-center gap-1.5"
                        >
                          <BsCheckCircleFill size={13} /> Screening Awaiting Medical Review
                        </Link>
                      )}
                      {isApproved && (
                        <Link 
                          to={`/donor/screening/${req.id}`} 
                          className="btn btn-success btn-sm px-3.5 py-2 rounded-pill text-white shadow-sm d-inline-flex align-items-center gap-1.5"
                        >
                          <BsCheckCircleFill size={13} /> Medically Cleared – View Hospital Coordination
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 4. TWO-COLUMN WORKSPACE: LEFT (TABLES) & RIGHT (SIDEBAR PANELS) */}
      <div className="row g-4 mb-4">
        {/* LEFT COLUMN: OPERATIONAL TABLES (8 COLS) */}
        <div className="col-lg-8">
          {/* Section A: Urgent Compatible Blood Requests */}
          <div className="card-warm-friendly p-4 mb-4">
            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2 mb-3 pb-3 border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
              <div>
                <h5 className="fw-bold text-warm-dark mb-0 d-flex align-items-center gap-2">
                  <BsDropletFill className="text-danger" /> Urgent Compatible Blood Requests
                </h5>
                <small className="text-warm-muted">Patients matching your {bloodGroupKey} blood profile for instant dispatch</small>
              </div>

              {/* Filter Tabs */}
              <div className="d-flex align-items-center gap-1.5" role="group">
                <button
                  type="button"
                  className={`warm-tab ${requestFilter === 'ALL' ? 'active' : ''}`}
                  style={{ fontSize: '11px' }}
                  onClick={() => setRequestFilter('ALL')}
                >
                  All Compatible ({nearbyRequests.length})
                </button>
                <button
                  type="button"
                  className={`warm-tab ${requestFilter === 'EMERGENCY' ? 'active' : ''}`}
                  style={{ fontSize: '11px' }}
                  onClick={() => setRequestFilter('EMERGENCY')}
                >
                  Emergency ({emergencyCount})
                </button>
              </div>
            </div>

            {filteredRequests.length === 0 ? (
              <div className="text-center py-5 rounded-3 border" style={{ backgroundColor: 'var(--warm-canvas)', borderColor: 'var(--warm-border)' }}>
                <BsCheckCircleFill className="text-success mb-2" size={32} />
                <h6 className="fw-bold text-warm-dark mb-1">No Pending Requests at this Moment</h6>
                <p className="text-warm-muted small mb-0">
                  {requestFilter === 'EMERGENCY'
                    ? 'There are currently no critical emergency requests matching your profile.'
                    : 'Thank you for standing by. We will notify you instantly when a compatible patient requires blood.'}
                </p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="small" style={{ backgroundColor: 'var(--warm-canvas)', color: 'var(--warm-muted)' }}>
                    <tr>
                      <th style={{ width: '28%' }}>Patient &amp; Required Date</th>
                      <th style={{ width: '12%' }}>Blood</th>
                      <th style={{ width: '10%' }}>Units</th>
                      <th style={{ width: '26%' }}>Hospital &amp; Location</th>
                      <th style={{ width: '12%' }}>Urgency</th>
                      <th style={{ width: '12%' }} className="text-end">Respond</th>
                    </tr>
                  </thead>
                  <tbody className="small">
                    {filteredRequests.map((req) => (
                      <tr key={req.id} style={{ borderColor: 'var(--warm-border)' }}>
                        <td>
                          <Link to={`/requests/${req.id}`} className="text-decoration-none fw-bold text-warm-dark d-block">
                            {req.patientName}
                          </Link>
                          <span className="text-warm-muted" style={{ fontSize: '11px' }}>
                            <BsCalendarFill className="me-1 text-secondary" size={10} />
                            Req: {req.requiredDate}
                          </span>
                        </td>
                        <td>
                          <span className="blood-badge-pill" style={{ width: '32px', height: '32px', fontSize: '0.85rem', backgroundColor: 'var(--warm-crimson-soft)', color: 'var(--warm-crimson)', border: '1.5px solid var(--warm-crimson-border)' }}>
                            {req.bloodGroup}
                          </span>
                        </td>
                        <td>
                          <strong className="text-warm-dark">{req.unitsRequired}</strong> unit(s)
                        </td>
                        <td>
                          <div className="text-warm-dark fw-semibold text-truncate" style={{ maxWidth: 180 }}>
                            {req.hospitalName}
                          </div>
                          <div className="text-warm-muted text-truncate" style={{ fontSize: '11px', maxWidth: 180 }}>
                            {req.city}{req.state ? `, ${req.state}` : ''}
                            {req.approximateDistanceKm !== null && req.approximateDistanceKm !== undefined && (
                              <span className="badge bg-light text-dark border ms-1" style={{ borderColor: 'var(--warm-border)' }}>~{req.approximateDistanceKm} km</span>
                            )}
                          </div>
                        </td>
                        <td>
                          <UrgencyBadge urgency={req.urgency} />
                        </td>
                        <td className="text-end">
                          {req.status === 'ACCEPTED' ? (
                            <Link
                              to={`/donor/screening/${req.id}`}
                              className="btn btn-sm btn-warm-crimson py-1 px-3 d-inline-flex align-items-center gap-1"
                            >
                              <BsHeartPulseFill size={11} /> Screening
                            </Link>
                          ) : (
                            <div className="d-inline-flex gap-1.5">
                              <button
                                type="button"
                                className="btn btn-sm btn-success py-1 px-3 rounded-pill fw-bold d-inline-flex align-items-center gap-1 shadow-xs"
                                onClick={() => handleRespond(req, 'ACCEPT')}
                                title="1-Click Accept Request"
                              >
                                <BsCheckLg size={11} /> 1-Click Accept
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm btn-warm-outline py-1 px-2"
                                onClick={() => handleRespond(req, 'REJECT')}
                                title="Decline"
                              >
                                <BsXLg size={11} />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Section B: Recent Verified Donation Records */}
          <div className="card-warm-friendly p-4">
            <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
              <div>
                <h5 className="fw-bold text-warm-dark mb-0 d-flex align-items-center gap-2">
                  <BsClockHistory className="text-secondary" /> My Verified Donation Records
                </h5>
                <small className="text-warm-muted">Official hospital transfusions and signed certificates</small>
              </div>
              <Link to="/donor/history" className="btn btn-warm-outline btn-sm px-3 py-1" style={{ fontSize: '12px' }}>
                View All &rarr;
              </Link>
            </div>

            {recentDonations.length === 0 ? (
              <div className="text-center py-4 rounded-3 border" style={{ backgroundColor: 'var(--warm-canvas)', borderColor: 'var(--warm-border)' }}>
                <BsCalendarCheckFill className="text-muted mb-2" size={24} />
                <h6 className="fw-bold text-warm-dark mb-1">No Completed Donations Logged Yet</h6>
                <p className="text-warm-muted small mb-0">
                  When you fulfill a verified donation request, your clinical sign-off will appear here.
                </p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0 small">
                  <thead className="small" style={{ backgroundColor: 'var(--warm-canvas)', color: 'var(--warm-muted)' }}>
                    <tr>
                      <th>Donation ID</th>
                      <th>Hospital &amp; City</th>
                      <th>Units</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentDonations.map((d) => (
                      <tr key={d.id || d._id} style={{ borderColor: 'var(--warm-border)' }}>
                        <td>
                          <strong className="text-danger">{d.donationId || 'DON-' + String(d.id || d._id).slice(-6)}</strong>
                        </td>
                        <td>{d.hospitalName}, {d.city}</td>
                        <td><strong className="text-warm-dark">{d.units || 1}</strong> unit(s)</td>
                        <td>{d.donationDate ? new Date(d.donationDate).toLocaleDateString() : 'Recent'}</td>
                        <td>
                          <span className={`badge rounded-pill ${d.status === 'COMPLETED' ? 'badge-warm-sage' : 'badge-warm-muted'}`}>
                            {d.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: CONTROLS, RADAR & PROFILE (4 COLS) */}
        <div className="col-lg-4">
          {/* Card 1: Live GPS Proximity Radar */}
          <div className="card-warm-friendly p-3.5 mb-4">
            <div className="d-flex justify-content-between align-items-start mb-2.5">
              <div>
                <span className={`badge rounded-pill d-inline-flex align-items-center gap-1 mb-1.5 ${sharingGps ? 'badge-warm-sage' : 'badge-warm-muted'}`} style={{ fontSize: '11px' }}>
                  <BsBroadcast size={11} className={sharingGps ? 'text-success' : 'text-secondary'} />
                  {sharingGps ? 'LIVE GPS ACTIVE' : 'GPS STANDBY'}
                </span>
                <h6 className="fw-bold text-warm-dark mb-0">Emergency Proximity Radar</h6>
              </div>
              <span className={`badge rounded-pill ${wsConnected ? 'badge-warm-sage' : 'badge-warm-muted'}`} style={{ fontSize: '10px' }}>
                {wsConnected ? 'Live Sync' : 'Reconnecting'}
              </span>
            </div>

            <p className="text-warm-muted small mb-3" style={{ fontSize: '12px' }}>
              Enables verified emergency hospitals to discover you for time-critical transfusions within a 25 km radius.
            </p>

            {gpsFeedback && (
              <div className="alert alert-success py-1.5 px-2.5 small mb-2.5 d-flex justify-content-between align-items-center rounded border-0 bg-success-subtle text-success" style={{ fontSize: '11px' }}>
                <span>{gpsFeedback}</span>
                <button type="button" className="btn-close btn-sm" style={{ fontSize: '8px' }} onClick={() => setGpsFeedback('')} />
              </div>
            )}

            {gpsError && (
              <div className="alert alert-danger py-1.5 px-2.5 small mb-2.5 d-flex justify-content-between align-items-center rounded border-0 bg-danger-subtle text-danger" style={{ fontSize: '11px' }}>
                <span><BsExclamationTriangleFill className="me-1" /> {gpsError}</span>
                <button type="button" className="btn-close btn-sm" style={{ fontSize: '8px' }} onClick={() => setGpsError('')} />
              </div>
            )}

            <div className="p-2.5 rounded-3 border mb-3 small" style={{ backgroundColor: 'var(--warm-canvas)', borderColor: 'var(--warm-border)' }}>
              <div className="text-warm-muted d-flex align-items-start gap-1.5" style={{ fontSize: '11px' }}>
                <BsLockFill className="text-danger flex-shrink-0 mt-0.5" size={11} />
                <span>
                  <strong className="text-warm-dark">Privacy Protected:</strong> Approximate perimeter masking active. Coordinates are shielded and auto-expire after 30 minutes.
                </span>
              </div>
            </div>

            <div className="d-flex align-items-center justify-content-between pt-1">
              {!sharingGps ? (
                <button
                  type="button"
                  className="btn btn-warm-crimson btn-sm px-3.5 py-2 d-inline-flex align-items-center gap-1.5"
                  disabled={gpsLoading}
                  onClick={handleStartGps}
                  style={{ fontSize: '12px' }}
                >
                  <BsGeoAltFill size={11} />
                  {gpsLoading ? 'Acquiring GPS...' : 'Start Live Sharing'}
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-warm-outline btn-sm px-3.5 py-2 d-inline-flex align-items-center gap-1.5 text-danger"
                  disabled={gpsLoading}
                  onClick={handleStopGps}
                  style={{ fontSize: '12px' }}
                >
                  <BsStopCircleFill size={12} />
                  {gpsLoading ? 'Stopping...' : 'Stop Sharing'}
                </button>
              )}

              <div className="text-end text-warm-muted small" style={{ fontSize: '11px' }}>
                <div>Sync: <strong className="text-warm-dark">{lastGpsSync ? new Date(lastGpsSync).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Never'}</strong></div>
                {gpsAccuracy !== null && <div>Precision: ~{gpsAccuracy}m</div>}
              </div>
            </div>
          </div>

          {/* Card 2: Hospital Emergency Direct Invitations */}
          {invitations.length > 0 && (
            <div className="card-warm-friendly p-3.5 mb-4">
              <div className="d-flex justify-content-between align-items-center mb-2.5 pb-2 border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
                <div>
                  <h6 className="fw-bold text-warm-dark mb-0 d-flex align-items-center gap-1.5">
                    <BsHospital className="text-danger" /> Direct Hospital Alerts
                  </h6>
                  <small className="text-warm-muted" style={{ fontSize: '11px' }}>Priority requests targeting you</small>
                </div>
                <span className="badge badge-warm-crimson">{invitations.length}</span>
              </div>

              <div className="d-flex flex-column gap-2" style={{ maxHeight: 240, overflowY: 'auto' }}>
                {invitations.slice(0, 4).map((inv) => (
                  <div key={inv.id || inv.requestId} className="p-2.5 rounded-3 border" style={{ backgroundColor: 'var(--warm-canvas)', borderColor: 'var(--warm-border)' }}>
                    <div className="d-flex justify-content-between align-items-start gap-1">
                      <div>
                        <strong className="text-warm-dark d-block" style={{ fontSize: '12px' }}>
                          {inv.hospitalName || 'Verified Hospital'}
                        </strong>
                        <small className="text-warm-muted d-block" style={{ fontSize: '11px' }}>
                          {inv.bloodGroup} &bull; {inv.unitsRequired || 1} unit(s)
                          {inv.approximateDistanceKm && ` &bull; ~${inv.approximateDistanceKm} km`}
                        </small>
                      </div>
                      <Link
                        to={`/requests/${inv.requestId}`}
                        className="btn btn-xs btn-warm-crimson px-2.5 py-1"
                        style={{ fontSize: '11px' }}
                      >
                        1-Click Respond &rarr;
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Card 3: Donor Contact & Clinical Profile */}
          <div className="card-warm-friendly p-3.5 mb-4">
            <div className="d-flex justify-content-between align-items-center mb-2.5 pb-2 border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
              <h6 className="fw-bold text-warm-dark mb-0 d-flex align-items-center gap-1.5">
                <BsPersonBadge className="text-danger" /> Donor Profile &amp; Contact
              </h6>
              <Link to="/donor/profile" className="text-danger small fw-semibold text-decoration-none" style={{ fontSize: '11px' }}>
                Edit &rarr;
              </Link>
            </div>

            <div className="d-flex flex-column gap-2 small">
              <div className="d-flex justify-content-between align-items-center py-1 border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
                <span className="text-warm-muted">Registered Phone</span>
                <strong className="text-warm-dark">{donor.phone || user?.phone || 'Not set'}</strong>
              </div>
              <div className="d-flex justify-content-between align-items-center py-1 border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
                <span className="text-warm-muted">Registered Email</span>
                <strong className="text-warm-dark text-truncate" style={{ maxWidth: 160 }} title={donor.email || user?.email}>
                  {donor.email || user?.email || 'Not set'}
                </strong>
              </div>
              <div className="d-flex justify-content-between align-items-center py-1 border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
                <span className="text-warm-muted">Primary District</span>
                <strong className="text-warm-dark text-truncate" style={{ maxWidth: 160 }}>
                  {donor.city || user?.city || 'Not set'}{donor.state || user?.state ? `, ${donor.state || user?.state}` : ''}
                </strong>
              </div>
              <div className="d-flex justify-content-between align-items-center py-1">
                <span className="text-warm-muted">Emergency Contact</span>
                <strong className="text-warm-dark text-truncate" style={{ maxWidth: 160 }}>
                  {donor.emergencyContact || 'None listed'}
                </strong>
              </div>
            </div>
          </div>

          {/* Card 4: Pre-Donation Clinical Checklist */}
          <div className="card-warm-friendly p-3.5">
            <h6 className="fw-bold text-warm-dark mb-2 d-flex align-items-center gap-1.5">
              <BsClipboard2PulseFill className="text-danger" /> Pre-Donation Checklist
            </h6>
            <ul className="list-unstyled mb-0 small text-warm-muted d-flex flex-column gap-2" style={{ fontSize: '12px' }}>
              <li className="d-flex align-items-start gap-2">
                <BsCheckCircleFill className="text-success flex-shrink-0 mt-0.5" size={13} />
                <span>Drink at least <strong className="text-warm-dark">500 ml of water</strong> before arriving at the donation centre.</span>
              </li>
              <li className="d-flex align-items-start gap-2">
                <BsCheckCircleFill className="text-success flex-shrink-0 mt-0.5" size={13} />
                <span>Eat a nutritious, iron-rich meal <strong className="text-warm-dark">2 to 3 hours</strong> prior. Avoid fatty foods.</span>
              </li>
              <li className="d-flex align-items-start gap-2">
                <BsCheckCircleFill className="text-success flex-shrink-0 mt-0.5" size={13} />
                <span>Carry a valid <strong className="text-warm-dark">government photo ID</strong> for donor registration and verification.</span>
              </li>
              <li className="d-flex align-items-start gap-2">
                <BsCheckCircleFill className="text-success flex-shrink-0 mt-0.5" size={13} />
                <span>Rest <strong className="text-warm-dark">15 minutes</strong> post-donation; avoid strenuous exercise for 24 hours.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <DisclaimerAlert />

      {/* CONFIRMATION DIALOG FOR RESPONDING */}
      <ConfirmDialog
        open={Boolean(confirmDialog)}
        variant={confirmDialog?.action === 'ACCEPT' ? 'info' : 'danger'}
        title={confirmDialog?.action === 'ACCEPT' ? 'Accept Blood Donation Request?' : 'Decline Blood Donation Request?'}
        message={
          confirmDialog?.action === 'ACCEPT'
            ? `You are confirming to donate ${confirmDialog?.units} unit(s) of ${confirmDialog?.bloodGroup} blood for ${confirmDialog?.patientName} at ${confirmDialog?.hospitalName}. You will be guided to complete the pre-donation medical screening.`
            : `Are you sure you want to decline this request for ${confirmDialog?.patientName}? This request will be offered to other compatible donors.`
        }
        confirmLabel={confirmDialog?.action === 'ACCEPT' ? 'Yes, Accept & Proceed' : 'Decline Request'}
        loading={confirmLoading}
        onConfirm={executeRespond}
        onCancel={() => setConfirmDialog(null)}
      />
    </div>
  );
};

export default DonorDashboard;
