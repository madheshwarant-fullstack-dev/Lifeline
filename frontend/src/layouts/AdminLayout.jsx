import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PageTransition from '../components/common/PageTransition';
import { 
  BsDropletFill, 
  BsSpeedometer2, 
  BsPeople, 
  BsPersonCheck, 
  BsCardChecklist, 
  BsExclamationTriangleFill, 
  BsHeartFill, 
  BsHospital, 
  BsBarChartFill, 
  BsBell, 
  BsGearFill, 
  BsBoxArrowRight, 
  BsList, 
  BsArrowLeft, 
  BsHeartPulse,
  BsGeoAltFill
} from 'react-icons/bs';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="d-flex flex-column min-vh-100 admin-dark-theme" style={{ backgroundColor: '#101828', color: '#F8FAFC' }}>
      {/* Admin Top Header - Midnight Navy */}
      <header 
        className="px-3 px-md-4 py-2.5 border-bottom sticky-top"
        style={{ 
          backgroundColor: '#0B1120', 
          borderColor: '#1E293B',
          backdropFilter: 'blur(16px)',
          zIndex: 1040
        }}
      >
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-3">
            <button 
              className="btn btn-sm btn-outline-secondary d-lg-none text-light border-secondary"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              type="button"
              aria-label="Toggle navigation drawer"
            >
              <BsList size={18} />
            </button>
            <div className="d-flex align-items-center gap-2.5">
              <span 
                className="brand-logo-badge" 
                style={{ 
                  width: '34px', 
                  height: '34px', 
                  fontSize: '1rem',
                  background: '#DC2626'
                }}
              >
                <BsDropletFill />
              </span>
              <div className="d-flex align-items-baseline gap-2">
                <span className="fw-bolder fs-5 text-white lh-1" style={{ letterSpacing: '-0.02em' }}>
                  LIFE<span className="text-danger">LINE</span>
                </span>
                <span 
                  className="badge px-2 py-0.5 rounded-pill"
                  style={{ background: 'rgba(220, 38, 38, 0.2)', color: '#FCA5A5', border: '1px solid rgba(220, 38, 38, 0.35)', fontSize: '9px', fontWeight: 700 }}
                >
                  ADMIN CONSOLE
                </span>
              </div>
            </div>
          </div>

          <div className="d-flex align-items-center gap-3">
            <NavLink 
              to="/" 
              className="btn btn-sm d-none d-sm-flex align-items-center gap-1.5 rounded-pill px-3"
              style={{ background: '#1E293B', color: '#CBD5E1', border: '1px solid #334155', fontSize: '12px' }}
            >
              <BsArrowLeft size={12} /> View Public Portal
            </NavLink>
            <div className="text-end d-none d-md-block">
              <div className="small fw-semibold text-white">{user?.name || 'Administrator'}</div>
              <small style={{ color: '#94A3B8', fontSize: '10.5px' }}>Chief Health Systems Officer</small>
            </div>
            <button 
              className="btn btn-sm btn-danger px-3 d-flex align-items-center gap-1.5 fw-semibold rounded"
              style={{ fontSize: '12px' }}
              onClick={handleLogout}
            >
              <BsBoxArrowRight size={12} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="d-flex flex-grow-1 position-relative" style={{ minHeight: 'calc(100vh - 57px)' }}>
        {/* Admin Dark Sidebar */}
        <aside 
          className={`admin-sidebar-dark d-flex flex-column ${sidebarOpen ? 'd-flex' : 'd-none d-lg-flex'}`}
          style={{ 
            width: '260px', 
            minWidth: '260px', 
            flexShrink: 0,
            backgroundColor: '#0B1120',
            borderRight: '1px solid #1E293B'
          }}
        >
          <div className="p-3 border-bottom" style={{ borderColor: '#1E293B' }}>
            <small className="text-uppercase tracking-wider fw-bold" style={{ fontSize: '10.5px', color: '#64748B', letterSpacing: '0.08em' }}>
              Core Operations
            </small>
          </div>
          <nav className="nav flex-column py-2 flex-grow-1 gap-1 px-2">
            <NavLink 
              to="/admin" 
              className="sidebar-link rounded-2" 
              end 
              onClick={() => setSidebarOpen(false)}
            >
              <BsSpeedometer2 size={15} /> Overview
            </NavLink>
            <NavLink 
              to="/admin/donors" 
              className="sidebar-link rounded-2" 
              onClick={() => setSidebarOpen(false)}
            >
              <BsPersonCheck size={15} /> Donors &amp; GPS
            </NavLink>
            <NavLink 
              to="/admin/users" 
              className="sidebar-link rounded-2" 
              onClick={() => setSidebarOpen(false)}
            >
              <BsPeople size={15} /> Patients &amp; Users
            </NavLink>
            <NavLink 
              to="/admin/requests" 
              className="sidebar-link rounded-2" 
              onClick={() => setSidebarOpen(false)}
            >
              <BsCardChecklist size={15} /> Blood Requests
            </NavLink>
            <NavLink 
              to="/admin/emergency" 
              className="sidebar-link rounded-2" 
              style={{ color: '#FDA4AF' }}
              onClick={() => setSidebarOpen(false)}
            >
              <BsExclamationTriangleFill size={15} style={{ color: '#E11D48' }} /> Emergency Queue
            </NavLink>
            <NavLink 
              to="/admin/screenings" 
              className="sidebar-link rounded-2" 
              style={{ color: '#60A5FA' }}
              onClick={() => setSidebarOpen(false)}
            >
              <BsHeartPulse size={15} style={{ color: '#3B82F6' }} /> Medical Reviews
            </NavLink>
            <NavLink 
              to="/admin/donations" 
              className="sidebar-link rounded-2" 
              onClick={() => setSidebarOpen(false)}
            >
              <BsHeartFill size={15} /> Transfusion Records
            </NavLink>
            <NavLink 
              to="/admin/hospitals" 
              className="sidebar-link rounded-2" 
              onClick={() => setSidebarOpen(false)}
            >
              <BsHospital size={15} /> Hospital Centers
            </NavLink>
            <NavLink 
              to="/find-donors" 
              className="sidebar-link rounded-2" 
              onClick={() => setSidebarOpen(false)}
            >
              <BsGeoAltFill size={15} /> Location Monitoring
            </NavLink>
            <NavLink 
              to="/admin/reports" 
              className="sidebar-link rounded-2" 
              onClick={() => setSidebarOpen(false)}
            >
              <BsBarChartFill size={15} /> Compliance Reports
            </NavLink>
            <NavLink 
              to="/admin/notifications" 
              className="sidebar-link rounded-2" 
              onClick={() => setSidebarOpen(false)}
            >
              <BsBell size={15} /> Telemetry Alerts
            </NavLink>
            <NavLink 
              to="/admin/settings" 
              className="sidebar-link rounded-2" 
              onClick={() => setSidebarOpen(false)}
            >
              <BsGearFill size={15} /> Platform Settings
            </NavLink>
          </nav>
        </aside>

        {/* Admin Content Area - Dark Midnight Navy Theme */}
        <main 
          className="flex-grow-1 p-3 p-md-4 p-xl-4" 
          style={{ 
            minWidth: 0, 
            overflowX: 'hidden',
            backgroundColor: '#101828'
          }}
        >
          <div className="container-fluid px-0 px-xl-2" style={{ maxWidth: '1440px' }}>
            <PageTransition>
              <Outlet />
            </PageTransition>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
