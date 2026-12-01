import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import { useWebSocket } from '../../context/WebSocketContext';
import StatusBadge from '../../components/common/StatusBadge';
import UrgencyBadge from '../../components/common/UrgencyBadge';
import AnimatedCounter from '../../components/common/AnimatedCounter';
import { SkeletonDashboard } from '../../components/common/LoadingSkeleton';
import TiltCard from '../../components/3d/TiltCard';
import { 
  BsPeopleFill, 
  BsPersonCheckFill, 
  BsHeartPulseFill, 
  BsCardChecklist, 
  BsExclamationTriangleFill, 
  BsCheckCircleFill, 
  BsHospital, 
  BsPieChartFill, 
  BsBarChartFill,
  BsArrowRight
} from 'react-icons/bs';

const AdminDashboard = () => {
  const { subscribe } = useWebSocket();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAdminStats = useCallback(async () => {
    try {
      const res = await adminService.getDashboardStats();
      if (res && res.data) {
        setData(res.data);
      }
    } catch (err) {
      console.error('Failed to load admin dashboard:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdminStats();
    const unsubAll = subscribe('*', (payload) => {
      if (
        payload?.event &&
        ['request_created', 'donor_responded', 'request_status_updated', 'donor_availability_updated'].includes(
          payload.event
        )
      ) {
        fetchAdminStats();
      }
    });
    return unsubAll;
  }, [fetchAdminStats, subscribe]);

  if (loading) {
    return <SkeletonDashboard />;
  }

  const stats = data?.stats || {};
  const charts = data?.charts || {};
  const recentEmergency = data?.recentEmergency || [];
  const recentUsers = data?.recentUsers || [];

  const bloodGroupDistribution = charts.bloodGroupDistribution || {};
  const urgencyDistribution = charts.urgencyDistribution || {};
  const cityDistribution = charts.cityDistribution || {};

  return (
    <div>
      {/* Top Welcome Header */}
      <div 
        className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 pb-3 border-bottom"
        style={{ borderColor: '#334155' }}
      >
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <h2 className="fw-bold mb-0 text-white" style={{ letterSpacing: '-0.02em' }}>
              Administrative Cockpit
            </h2>
            <span 
              className="badge px-2.5 py-1 rounded-pill"
              style={{ background: 'rgba(22, 163, 106, 0.2)', color: '#4ADE80', border: '1px solid rgba(22, 163, 106, 0.4)', fontSize: '11px' }}
            >
              ● SYSTEM OPERATIONAL
            </span>
          </div>
          <p className="small mb-0" style={{ color: '#94A3B8' }}>
            Real-time live telemetry, 2dsphere GPS donor availability, and clinical transfusion workflow metrics.
          </p>
        </div>
        <div className="mt-3 mt-md-0 d-flex gap-2">
          <Link 
            to="/admin/emergency" 
            className="btn btn-sm btn-danger rounded fw-semibold d-flex align-items-center gap-1.5 px-3 py-1.5 shadow-sm"
          >
            <BsExclamationTriangleFill /> Review Emergency Queue ({stats.emergencyRequests || 0})
          </Link>
        </div>
      </div>

      {/* 1. SEVEN CORE KPI METRIC CARDS */}
      <div className="row g-3 mb-4">
        {/* Total Users */}
        <div className="col-sm-6 col-lg-3">
          <TiltCard maxTilt={5} scale={1.02} glareOpacity={0.12} className="h-100">
            <div className="admin-card-dark p-3.5 h-100 d-flex align-items-center justify-content-between">
              <div>
                <small className="fw-semibold text-uppercase" style={{ color: '#94A3B8', fontSize: '11px', letterSpacing: '0.05em' }}>
                  Total Accounts
                </small>
                <h3 className="fw-bold text-white mb-0 mt-1">
                  <AnimatedCounter value={stats.totalUsers || 0} />
                </h3>
                <small style={{ color: '#64748B', fontSize: '11px' }}>Platform Registrations</small>
              </div>
              <span 
                className="rounded-circle p-2.5 d-flex align-items-center justify-content-center text-white"
                style={{ width: '42px', height: '42px', background: '#334155' }}
              >
                <BsPeopleFill size={18} />
              </span>
            </div>
          </TiltCard>
        </div>

        {/* Total Donors */}
        <div className="col-sm-6 col-lg-3">
          <TiltCard maxTilt={5} scale={1.02} glareOpacity={0.14} glowColor="rgba(251, 113, 133, 0.2)" className="h-100">
            <div className="admin-card-dark p-3.5 h-100 d-flex align-items-center justify-content-between">
              <div>
                <small className="fw-semibold text-uppercase" style={{ color: '#FDA4AF', fontSize: '11px', letterSpacing: '0.05em' }}>
                  Total Donors
                </small>
                <h3 className="fw-bold mb-0 mt-1" style={{ color: '#FB7185' }}>
                  <AnimatedCounter value={stats.totalDonors || 0} />
                </h3>
                <small style={{ color: '#64748B', fontSize: '11px' }}>Verified Registry</small>
              </div>
              <span 
                className="rounded-circle p-2.5 d-flex align-items-center justify-content-center text-white"
                style={{ width: '42px', height: '42px', background: 'rgba(225, 29, 72, 0.25)', color: '#FB7185' }}
              >
                <BsPersonCheckFill size={18} />
              </span>
            </div>
          </TiltCard>
        </div>

        {/* Available Donors */}
        <div className="col-sm-6 col-lg-3">
          <TiltCard maxTilt={5} scale={1.02} glareOpacity={0.14} glowColor="rgba(34, 197, 94, 0.2)" className="h-100">
            <div className="admin-card-dark p-3.5 h-100 d-flex align-items-center justify-content-between">
              <div>
                <small className="fw-semibold text-uppercase" style={{ color: '#86EFAC', fontSize: '11px', letterSpacing: '0.05em' }}>
                  Active on Radar
                </small>
                <h3 className="fw-bold text-success mb-0 mt-1">
                  <AnimatedCounter value={stats.availableDonors || 0} />
                </h3>
                <small style={{ color: '#4ADE80', fontSize: '11px' }}>Ready for Instant Dispatch</small>
              </div>
              <span 
                className="rounded-circle p-2.5 d-flex align-items-center justify-content-center text-white"
                style={{ width: '42px', height: '42px', background: 'rgba(22, 163, 106, 0.25)', color: '#4ADE80' }}
              >
                <BsHeartPulseFill size={18} />
              </span>
            </div>
          </TiltCard>
        </div>

        {/* Total Blood Requests */}
        <div className="col-sm-6 col-lg-3">
          <TiltCard maxTilt={5} scale={1.02} glareOpacity={0.12} glowColor="rgba(59, 130, 246, 0.2)" className="h-100">
            <div className="admin-card-dark p-3.5 h-100 d-flex align-items-center justify-content-between">
              <div>
                <small className="fw-semibold text-uppercase" style={{ color: '#93C5FD', fontSize: '11px', letterSpacing: '0.05em' }}>
                  Total Requests
                </small>
                <h3 className="fw-bold text-white mb-0 mt-1">
                  <AnimatedCounter value={stats.totalRequests || 0} />
                </h3>
                <small style={{ color: '#64748B', fontSize: '11px' }}>Created to date</small>
              </div>
              <span 
                className="rounded-circle p-2.5 d-flex align-items-center justify-content-center text-white"
                style={{ width: '42px', height: '42px', background: 'rgba(59, 130, 246, 0.25)', color: '#60A5FA' }}
              >
                <BsCardChecklist size={18} />
              </span>
            </div>
          </TiltCard>
        </div>

        {/* Emergency Requests */}
        <div className="col-sm-6 col-lg-4">
          <TiltCard maxTilt={5} scale={1.02} glareOpacity={0.16} glowColor="rgba(220, 38, 38, 0.35)" className="h-100">
            <div 
              className="admin-card-dark p-3.5 h-100 d-flex align-items-center justify-content-between"
              style={{ border: '1px solid #DC2626', background: 'rgba(220, 38, 38, 0.08)' }}
            >
              <div>
                <small className="fw-bold text-uppercase" style={{ color: '#FCA5A5', fontSize: '11px', letterSpacing: '0.05em' }}>
                  Emergency Requests
                </small>
                <h3 className="fw-bold text-danger mb-0 mt-1">
                  <AnimatedCounter value={stats.emergencyRequests || 0} />
                </h3>
                <small className="text-danger" style={{ fontSize: '11px' }}>High-Priority ICU Alerts</small>
              </div>
              <span 
                className="rounded-circle p-2.5 d-flex align-items-center justify-content-center text-white shadow-sm"
                style={{ width: '42px', height: '42px', background: '#DC2626' }}
              >
                <BsExclamationTriangleFill size={18} />
              </span>
            </div>
          </TiltCard>
        </div>

        {/* Completed Donations */}
        <div className="col-sm-6 col-lg-4">
          <TiltCard maxTilt={5} scale={1.02} glareOpacity={0.14} glowColor="rgba(34, 197, 94, 0.2)" className="h-100">
            <div className="admin-card-dark p-3.5 h-100 d-flex align-items-center justify-content-between">
              <div>
                <small className="fw-semibold text-uppercase" style={{ color: '#86EFAC', fontSize: '11px', letterSpacing: '0.05em' }}>
                  Completed Transfusions
                </small>
                <h3 className="fw-bold text-success mb-0 mt-1">
                  <AnimatedCounter value={stats.completedDonations || 0} />
                </h3>
                <small style={{ color: '#64748B', fontSize: '11px' }}>Fulfilled and Signed Off</small>
              </div>
              <span 
                className="rounded-circle p-2.5 d-flex align-items-center justify-content-center text-white"
                style={{ width: '42px', height: '42px', background: 'rgba(22, 163, 106, 0.25)', color: '#4ADE80' }}
              >
                <BsCheckCircleFill size={18} />
              </span>
            </div>
          </TiltCard>
        </div>

        {/* Registered Hospitals */}
        <div className="col-sm-6 col-lg-4">
          <TiltCard maxTilt={5} scale={1.02} glareOpacity={0.12} glowColor="rgba(14, 165, 233, 0.2)" className="h-100">
            <div className="admin-card-dark p-3.5 h-100 d-flex align-items-center justify-content-between">
              <div>
                <small className="fw-semibold text-uppercase" style={{ color: '#93C5FD', fontSize: '11px', letterSpacing: '0.05em' }}>
                  Partner Hospitals
                </small>
                <h3 className="fw-bold text-white mb-0 mt-1">
                  <AnimatedCounter value={stats.totalHospitals || 0} />
                </h3>
                <small style={{ color: '#64748B', fontSize: '11px' }}>Certified Medical Centers</small>
              </div>
              <span 
                className="rounded-circle p-2.5 d-flex align-items-center justify-content-center text-white"
                style={{ width: '42px', height: '42px', background: 'rgba(14, 165, 233, 0.25)', color: '#38BDF8' }}
              >
                <BsHospital size={18} />
              </span>
            </div>
          </TiltCard>
        </div>
      </div>

      {/* 2. ANALYTICS CHARTS CARDS */}
      <div className="row g-3 mb-4">
        {/* Blood Group Distribution Progress Bar Matrix */}
        <div className="col-lg-5">
          <div className="admin-card-dark p-4 h-100">
            <h5 className="fw-bold text-white mb-1 d-flex align-items-center gap-2">
              <BsBarChartFill className="text-danger" /> Blood Group Inventory Distribution
            </h5>
            <small style={{ color: '#94A3B8' }} className="d-block mb-3">Count of registered donors by serological type</small>

            <div className="d-flex flex-column gap-2.5">
              {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => {
                const count = bloodGroupDistribution[bg] || 0;
                const maxVal = Math.max(...Object.values(bloodGroupDistribution), 1);
                const percent = Math.round((count / maxVal) * 100);
                return (
                  <div key={bg} className="d-flex align-items-center gap-2 small">
                    <span className="fw-bold text-light" style={{ width: '38px' }}>{bg}</span>
                    <div className="progress flex-grow-1" style={{ height: '14px', backgroundColor: '#0B1120' }}>
                      <div
                        className="progress-bar bg-danger"
                        role="progressbar"
                        style={{ width: `${percent}%` }}
                        aria-valuenow={count}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      />
                    </div>
                    <span className="fw-semibold text-end" style={{ width: '28px', color: '#CBD5E1' }}>{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Emergency vs Normal Breakdown */}
        <div className="col-lg-3">
          <div className="admin-card-dark p-4 h-100 d-flex flex-column justify-content-between">
            <div>
              <h5 className="fw-bold text-white mb-1 d-flex align-items-center gap-2">
                <BsPieChartFill style={{ color: '#F59E0B' }} /> Urgency Segmentation
              </h5>
              <small style={{ color: '#94A3B8' }} className="d-block mb-3">Patient triage categories</small>

              <div className="p-3 rounded-3 border mb-3" style={{ backgroundColor: '#0B1120', borderColor: '#334155' }}>
                <div className="d-flex justify-content-between mb-2">
                  <span className="small fw-semibold text-danger">EMERGENCY</span>
                  <strong className="text-danger">{urgencyDistribution['EMERGENCY'] || 0}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="small fw-semibold text-warning">HIGH</span>
                  <strong className="text-warning">{urgencyDistribution['HIGH'] || 0}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="small fw-semibold text-info">NORMAL</span>
                  <strong className="text-info">{urgencyDistribution['NORMAL'] || 0}</strong>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="small fw-semibold" style={{ color: '#94A3B8' }}>LOW</span>
                  <strong style={{ color: '#CBD5E1' }}>{urgencyDistribution['LOW'] || 0}</strong>
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-3 text-center" style={{ backgroundColor: 'rgba(225, 29, 72, 0.1)', border: '1px solid rgba(225, 29, 72, 0.2)' }}>
              <small style={{ color: '#FDA4AF', fontSize: '11px' }}>
                Immediate dispatch active on all EMERGENCY flags.
              </small>
            </div>
          </div>
        </div>

        {/* Geographic Hub Distribution */}
        <div className="col-lg-4">
          <div className="admin-card-dark p-4 h-100">
            <h5 className="fw-bold text-white mb-1 d-flex align-items-center gap-2">
              <BsHospital style={{ color: '#38BDF8' }} /> Top Geographic Hubs
            </h5>
            <small style={{ color: '#94A3B8' }} className="d-block mb-3">Geographic clustering of active demand</small>

            {Object.keys(cityDistribution).length === 0 ? (
              <p className="small mb-0 text-center py-4" style={{ color: '#64748B' }}>No city geographic records logged.</p>
            ) : (
              <div className="d-flex flex-column gap-2">
                {Object.entries(cityDistribution).slice(0, 6).map(([city, count]) => (
                  <div key={city} className="d-flex justify-content-between align-items-center py-1.5 border-bottom" style={{ borderColor: '#334155' }}>
                    <span className="small fw-medium text-light">{city}</span>
                    <span 
                      className="badge rounded-pill px-2.5 py-1 fw-bold"
                      style={{ backgroundColor: '#0B1120', color: '#38BDF8', border: '1px solid #334155' }}
                    >
                      {count} records
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. RECENT EMERGENCY REQUESTS TABLE */}
      <div className="admin-card-dark p-4 mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom" style={{ borderColor: '#334155' }}>
          <div>
            <h5 className="fw-bold text-white mb-0 d-flex align-items-center gap-2">
              <BsExclamationTriangleFill className="text-danger" /> Active Emergency Requests
            </h5>
            <small style={{ color: '#94A3B8' }}>High-urgency hospital blood requests requiring donor matching</small>
          </div>
          <Link 
            to="/admin/emergency" 
            className="btn btn-sm btn-outline-danger px-3 py-1 fw-semibold rounded"
          >
            View All Emergency Queue &rarr;
          </Link>
        </div>

        {recentEmergency.length === 0 ? (
          <div className="p-4 text-center rounded-3" style={{ backgroundColor: '#0B1120' }}>
            <BsCheckCircleFill className="text-success mb-2" size={28} />
            <h6 className="fw-bold text-white mb-1">Emergency Queue Clear</h6>
            <small style={{ color: '#94A3B8' }}>No unresolved emergency blood requests pending.</small>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle mb-0" style={{ backgroundColor: 'transparent' }}>
              <thead>
                <tr className="small text-uppercase" style={{ borderColor: '#334155', color: '#94A3B8' }}>
                  <th>Patient</th>
                  <th>Blood Group</th>
                  <th>Hospital</th>
                  <th>City</th>
                  <th>Urgency</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentEmergency.map((req) => (
                  <tr key={req.id || req._id} style={{ borderColor: '#334155' }}>
                    <td>
                      <strong className="text-light">{req.patientName || 'Emergency Patient'}</strong>
                    </td>
                    <td>
                      <span className="blood-badge-pill" style={{ width: '32px', height: '32px', fontSize: '0.85rem' }}>
                        {req.bloodGroup}
                      </span>
                    </td>
                    <td className="small text-light">{req.hospitalName}</td>
                    <td className="small" style={{ color: '#94A3B8' }}>{req.city}</td>
                    <td>
                      <UrgencyBadge urgency={req.urgency} />
                    </td>
                    <td>
                      <StatusBadge status={req.status} />
                    </td>
                    <td>
                      <Link 
                        to={`/requests/${req.id || req._id}`} 
                        className="btn btn-sm btn-danger px-2.5 py-0.5 fw-semibold text-white rounded"
                        style={{ fontSize: '11px' }}
                      >
                        Inspect
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 4. RECENT USERS REGISTRATIONS */}
      <div className="admin-card-dark p-4">
        <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom" style={{ borderColor: '#334155' }}>
          <div>
            <h5 className="fw-bold text-white mb-0 d-flex align-items-center gap-2">
              <BsPeopleFill style={{ color: '#38BDF8' }} /> Recent Platform Registrations
            </h5>
            <small style={{ color: '#94A3B8' }}>Latest voluntary donors and hospital users registered on the platform</small>
          </div>
          <Link 
            to="/admin/users" 
            className="btn btn-sm rounded-pill fw-semibold px-3"
            style={{ backgroundColor: '#0B1120', color: '#CBD5E1', border: '1px solid #334155' }}
          >
            Manage All Users &rarr;
          </Link>
        </div>

        {recentUsers.length === 0 ? (
          <p className="small mb-0 text-center py-3" style={{ color: '#64748B' }}>No recent user records.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle mb-0" style={{ backgroundColor: 'transparent' }}>
              <thead>
                <tr className="small text-uppercase" style={{ borderColor: '#334155', color: '#94A3B8' }}>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Blood Group</th>
                  <th>City</th>
                  <th>Created Date</th>
                  <th>Account Status</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((u) => (
                  <tr key={u.id || u._id} style={{ borderColor: '#334155' }}>
                    <td>
                      <strong className="text-light">{u.name}</strong>
                      <small className="d-block" style={{ color: '#64748B', fontSize: '11px' }}>{u.email}</small>
                    </td>
                    <td>
                      <span className={`badge rounded-pill ${u.role === 'DONOR' ? 'bg-danger text-white' : u.role === 'HOSPITAL' ? 'bg-info text-dark' : 'bg-secondary'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="fw-bold text-danger">{u.bloodGroup || '—'}</td>
                    <td className="small" style={{ color: '#94A3B8' }}>{u.city || '—'}</td>
                    <td className="small" style={{ color: '#64748B' }}>
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'Recent'}
                    </td>
                    <td>
                      <span className={`badge rounded-pill ${u.status === 'BLOCKED' ? 'bg-danger text-white' : 'bg-success text-white'}`} style={{ fontSize: '10px' }}>
                        {u.status || 'ACTIVE'}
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
  );
};

export default AdminDashboard;
