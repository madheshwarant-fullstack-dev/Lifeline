import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { requestService } from '../../services/requestService';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/common/StatusBadge';
import UrgencyBadge from '../../components/common/UrgencyBadge';
import DisclaimerAlert from '../../components/common/DisclaimerAlert';
import AnimatedCounter from '../../components/common/AnimatedCounter';
import { SkeletonDashboard } from '../../components/common/LoadingSkeleton';
import TiltCard from '../../components/3d/TiltCard';
import { 
  BsPlusCircleFill, 
  BsCardChecklist, 
  BsCheckCircleFill, 
  BsHourglassSplit, 
  BsPeopleFill, 
  BsArrowRight,
  BsShieldCheck,
  BsSearch,
  BsLockFill
} from 'react-icons/bs';

const RequesterDashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const isHospital = user?.role === 'HOSPITAL';
  const hospitalProfile = user?.hospitalProfile || {};
  const isVerified = isHospital ? (hospitalProfile.isVerified !== false) : true;

  const fetchMyRequests = async () => {
    try {
      const res = await requestService.getRequests({ requesterId: user?.id });
      if (res && res.data) {
        setRequests(res.data);
      }
    } catch (e) {
      console.error('Failed to load requester requests:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelRequest = async (requestId) => {
    if (!window.confirm("Are you sure you want to cancel this request? Any alerted donors will be updated.")) return;
    try {
      await requestService.updateRequestStatus(requestId, 'CANCELLED');
      fetchMyRequests();
    } catch (e) {
      alert("Could not cancel blood request.");
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchMyRequests();
    }
  }, [user]);

  // Metrics
  const openCount = requests.filter(r => ['OPEN', 'PENDING', 'MATCHED'].includes(r.status)).length;
  const coordinationCount = requests.filter(r => ['ACCEPTED', 'SCREENING_SUBMITTED', 'SCHEDULED'].includes(r.status)).length;
  const completedCount = requests.filter(r => ['DONATION_COMPLETED', 'FULFILLED', 'CLOSED'].includes(r.status)).length;
  const emergencyCount = requests.filter(r => r.urgency === 'EMERGENCY').length;

  // Filtered list
  const filteredRequests = requests.filter(r => {
    if (statusFilter === 'OPEN' && !['OPEN', 'PENDING', 'MATCHED'].includes(r.status)) return false;
    if (statusFilter === 'COORDINATION' && !['ACCEPTED', 'SCREENING_SUBMITTED', 'SCHEDULED'].includes(r.status)) return false;
    if (statusFilter === 'FULFILLED' && !['DONATION_COMPLETED', 'FULFILLED', 'CLOSED'].includes(r.status)) return false;
    if (statusFilter === 'CANCELLED' && !['CANCELLED', 'EXPIRED'].includes(r.status)) return false;

    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      const patientMatch = (r.patientName || '').toLowerCase().includes(q);
      const bgMatch = (r.bloodGroup || '').toLowerCase().includes(q);
      const cityMatch = (r.city || '').toLowerCase().includes(q);
      const villageMatch = (r.village || '').toLowerCase().includes(q);
      const hospMatch = (r.hospitalName || '').toLowerCase().includes(q);
      return patientMatch || bgMatch || cityMatch || villageMatch || hospMatch;
    }
    return true;
  });

  if (loading) {
    return <SkeletonDashboard />;
  }

  return (
    <div className="py-2">
      {/* Top Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 pb-3 border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
        <div>
          <div className="d-flex align-items-center gap-2 mb-1.5">
            <span className="badge badge-warm-crimson px-2.5 py-1 text-uppercase small" style={{ fontSize: '11px', letterSpacing: '0.04em' }}>
              Transfusion Command
            </span>
            {isHospital && (
              isVerified ? (
                <span className="badge badge-warm-sage px-2.5 py-1 small fw-bold">
                  <BsShieldCheck className="me-1" /> Verified Partner
                </span>
              ) : (
                <span className="badge bg-warning-subtle text-warning border border-warning-subtle rounded-pill px-2.5 py-1 small fw-bold">
                  <BsShieldCheck className="me-1" /> Verification Pending
                </span>
              )
            )}
          </div>
          <h1 className="fw-bold text-warm-dark mb-1" style={{ letterSpacing: '-0.02em', fontSize: '1.85rem' }}>
            {isHospital ? 'Hospital Transfusion Dashboard' : 'Requester Dashboard'}
          </h1>
          <p className="text-warm-muted small mb-0">
            Welcome, <strong className="text-warm-dark">{user?.name}</strong>. Monitor real-time donor dispatch, screening status, and emergency transfusion units.
          </p>
        </div>
        <div className="mt-3 mt-md-0 d-flex flex-wrap gap-2">
          <Link to="/find-donors" className="btn btn-warm-outline btn-sm px-3.5 py-2 d-flex align-items-center gap-1.5">
            <BsSearch size={12} className="text-danger" /> Search Nearby Donors
          </Link>
          <Link to="/requester/create-request" className="btn btn-warm-crimson btn-sm px-4 py-2 d-flex align-items-center gap-1.5">
            <BsPlusCircleFill /> Create Blood Request
          </Link>
        </div>
      </div>

      {/* 1-Click Fast Emergency Matching Strip (Radical Distillation) */}
      <div className="p-3.5 px-4 mb-4 rounded-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3" style={{ background: 'linear-gradient(135deg, #FFF6F4 0%, #FFFFFF 100%)', border: '1.5px solid var(--warm-crimson-border)', boxShadow: 'var(--warm-shadow-sm)', borderRadius: '18px' }}>
        <div className="d-flex align-items-center gap-3">
          <span className="rounded-circle p-2.5 d-flex align-items-center justify-content-center flex-shrink-0 emergency-pulse-pill" style={{ backgroundColor: 'var(--warm-crimson)', color: '#FFFFFF', width: 42, height: 42 }}>
            <BsHourglassSplit size={18} />
          </span>
          <div>
            <div className="d-flex align-items-center gap-2">
              <strong className="text-warm-dark fw-bold" style={{ fontSize: '1.05rem' }}>Immediate Clinical Need?</strong>
              <span className="badge badge-warm-crimson px-2 py-0.5" style={{ fontSize: '10px' }}>Avg Match &lt; 15 Mins</span>
            </div>
            <p className="text-warm-muted small mb-0 mt-0.5">
              Launch instant GPS broadcast to all verified voluntary donors within your hospital's radius.
            </p>
          </div>
        </div>
        <div className="d-flex align-items-center gap-2 flex-shrink-0">
          <Link to="/requester/create-request" className="btn btn-warm-crimson btn-sm px-3.5 py-2 fw-bold d-flex align-items-center gap-1.5 shadow-sm">
            <BsPlusCircleFill size={13} /> 1-Click Emergency Request
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-lg-3">
          <TiltCard maxTilt={5} scale={1.02} className="h-100">
            <div className="card-warm-friendly p-3.5 h-100 d-flex align-items-center justify-content-between">
              <div>
                <small className="text-warm-muted fw-semibold d-block text-uppercase" style={{ fontSize: '10.5px', letterSpacing: '0.04em' }}>Open / Matching</small>
                <h3 className="fw-bold text-warm-dark mb-0 mt-1">
                  <AnimatedCounter value={openCount} />
                </h3>
                <small className="text-warm-muted" style={{ fontSize: '11px' }}>Seeking local donors</small>
              </div>
              <span className="rounded-circle p-2.5 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'var(--warm-crimson-soft)', color: 'var(--warm-crimson)', width: 44, height: 44 }}>
                <BsHourglassSplit size={20} />
              </span>
            </div>
          </TiltCard>
        </div>

        <div className="col-sm-6 col-lg-3">
          <TiltCard maxTilt={5} scale={1.02} className="h-100">
            <div className="card-warm-friendly p-3.5 h-100 d-flex align-items-center justify-content-between">
              <div>
                <small className="text-warm-muted fw-semibold d-block text-uppercase" style={{ fontSize: '10.5px', letterSpacing: '0.04em' }}>In Coordination</small>
                <h3 className="fw-bold text-primary mb-0 mt-1">
                  <AnimatedCounter value={coordinationCount} />
                </h3>
                <small className="text-primary fw-semibold" style={{ fontSize: '11px' }}>Screening &amp; Scheduling</small>
              </div>
              <span className="rounded-circle p-2.5 bg-primary-subtle text-primary d-flex align-items-center justify-content-center" style={{ width: 44, height: 44 }}>
                <BsPeopleFill size={20} />
              </span>
            </div>
          </TiltCard>
        </div>

        <div className="col-sm-6 col-lg-3">
          <TiltCard maxTilt={5} scale={1.02} className="h-100">
            <div className="card-warm-friendly p-3.5 h-100 d-flex align-items-center justify-content-between">
              <div>
                <small className="text-warm-muted fw-semibold d-block text-uppercase" style={{ fontSize: '10.5px', letterSpacing: '0.04em' }}>Fulfilled</small>
                <h3 className="fw-bold text-success mb-0 mt-1">
                  <AnimatedCounter value={completedCount} />
                </h3>
                <small className="text-warm-muted" style={{ fontSize: '11px' }}>Completed transfusions</small>
              </div>
              <span className="rounded-circle p-2.5 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'var(--warm-sage-soft)', color: 'var(--warm-sage)', width: 44, height: 44 }}>
                <BsCheckCircleFill size={20} />
              </span>
            </div>
          </TiltCard>
        </div>

        <div className="col-sm-6 col-lg-3">
          <TiltCard maxTilt={5} scale={1.02} className="h-100">
            <div className="card-warm-friendly p-3.5 h-100 d-flex align-items-center justify-content-between">
              <div>
                <small className="text-warm-muted fw-semibold d-block text-uppercase" style={{ fontSize: '10.5px', letterSpacing: '0.04em' }}>Emergency Priority</small>
                <h3 className="fw-bold mb-0 mt-1" style={{ color: 'var(--warm-crimson)' }}>
                  <AnimatedCounter value={emergencyCount} />
                </h3>
                <small className="fw-semibold" style={{ fontSize: '11px', color: 'var(--warm-crimson)' }}>High urgency flags</small>
              </div>
              <span className="rounded-circle p-2.5 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'var(--warm-crimson)', color: '#FFFFFF', width: 44, height: 44 }}>
                <BsCardChecklist size={20} />
              </span>
            </div>
          </TiltCard>
        </div>
      </div>

      {/* Requests Management Table Card */}
      <div className="card-warm-friendly p-4 mb-4">
        {/* Controls: Search & Status Tabs */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3 pb-3 border-bottom" style={{ borderColor: 'var(--warm-border)' }}>
          <div className="d-flex flex-wrap gap-1.5">
            {[
              { id: 'ALL', label: 'All Requests' },
              { id: 'OPEN', label: 'Open' },
              { id: 'COORDINATION', label: 'In Coordination' },
              { id: 'FULFILLED', label: 'Fulfilled' },
              { id: 'CANCELLED', label: 'Cancelled' }
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                className={`warm-tab ${statusFilter === tab.id ? 'active' : ''}`}
                onClick={() => setStatusFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="input-group input-group-sm" style={{ maxWidth: '320px' }}>
            <span className="input-group-text bg-white border-end-0 text-muted" style={{ borderColor: 'var(--warm-border)', borderRadius: '12px 0 0 12px' }}>
              <BsSearch size={12} />
            </span>
            <input
              type="text"
              className="form-control input-warm border-start-0"
              style={{ borderRadius: '0 12px 12px 0' }}
              placeholder="Search patient, blood group, city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Confidentiality Notice */}
        <div className="p-2.5 px-3 rounded-3 mb-3 small d-flex align-items-center gap-2" style={{ backgroundColor: 'var(--warm-canvas)', border: '1px solid var(--warm-border)', color: 'var(--warm-muted)' }}>
          <BsLockFill className="text-muted flex-shrink-0" size={12} />
          <span>
            <strong className="text-warm-dark">Data Privacy Standard:</strong> Hospital coordinators track active donor dispatches and clearance statuses. Personal medical questionnaires remain strictly encrypted.
          </span>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-danger spinner-border-sm" role="status" />
            <p className="text-warm-muted small mt-2">Loading hospital requests...</p>
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="text-center py-5 rounded-3 border" style={{ backgroundColor: 'var(--warm-canvas)', borderColor: 'var(--warm-border)' }}>
            <h6 className="fw-bold text-warm-dark mb-1">No Blood Requests Found</h6>
            <p className="text-warm-muted small mb-3">
              {statusFilter !== 'ALL' 
                ? `No requests matching status '${statusFilter}'.` 
                : 'No blood requests have been registered yet.'}
            </p>
            <Link to="/requester/create-request" className="btn btn-warm-crimson btn-sm fw-bold">
              Submit Blood Request
            </Link>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="small" style={{ backgroundColor: 'var(--warm-canvas)', color: 'var(--warm-muted)' }}>
                <tr>
                  <th>Patient</th>
                  <th>Blood Group</th>
                  <th>Units</th>
                  <th>Hospital &amp; Location</th>
                  <th>Urgency</th>
                  <th>Status</th>
                  <th className="text-end">Action</th>
                </tr>
              </thead>
              <tbody className="small">
                {filteredRequests.map((r) => (
                  <tr key={r.id || r._id} style={{ borderColor: 'var(--warm-border)' }}>
                    <td>
                      <strong className="text-warm-dark d-block">{r.patientName}</strong>
                      <span className="text-warm-muted" style={{ fontSize: '11px' }}>Required: {r.requiredDate}</span>
                    </td>
                    <td>
                      <span className="blood-badge-pill" style={{ width: '36px', height: '36px', fontSize: '0.85rem', backgroundColor: 'var(--warm-crimson-soft)', color: 'var(--warm-crimson)', border: '1.5px solid var(--warm-crimson-border)' }}>
                        {r.bloodGroup}
                      </span>
                    </td>
                    <td><strong className="text-warm-dark">{r.unitsRequired}</strong> unit(s)</td>
                    <td>
                      <div className="text-warm-dark fw-semibold">{r.hospitalName}</div>
                      <div className="text-warm-muted" style={{ fontSize: '11px' }}>
                        {r.village && (
                          <span className="badge badge-warm-crimson me-1">
                            🏡 {r.village}
                          </span>
                        )}
                        {r.city}{r.state ? `, ${r.state}` : ''}
                      </div>
                    </td>
                    <td><UrgencyBadge urgency={r.urgency} /></td>
                    <td><StatusBadge status={r.status} /></td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end align-items-center gap-1.5">
                        {['OPEN', 'PENDING', 'MATCHED'].includes(r.status) && (
                          <button
                            type="button"
                            className="btn btn-xs btn-warm-outline px-2.5 py-1"
                            onClick={() => handleCancelRequest(r.id || r._id)}
                            title="Cancel Request"
                          >
                            Cancel
                          </button>
                        )}
                        <Link to={`/requests/${r.id || r._id}`} className="btn btn-xs btn-warm-crimson px-3 py-1.5 d-flex align-items-center gap-1">
                          Live Radar &amp; Donors <BsArrowRight size={10} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <DisclaimerAlert />
    </div>
  );
};

export default RequesterDashboard;
