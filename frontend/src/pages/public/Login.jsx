import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  BsDropletFill,
  BsLockFill,
  BsEnvelopeFill,
  BsBoxArrowInRight,
  BsExclamationCircleFill,
  BsEyeFill,
  BsEyeSlashFill,
  BsInfoCircleFill
} from 'react-icons/bs';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login({ email: email.trim(), password });

      const destination = location.state?.from?.pathname;
      if (destination) {
        navigate(destination, { replace: true });
      } else if (user.role === 'ADMIN') {
        navigate('/admin');
      } else if (user.role === 'DONOR') {
        navigate('/donor/dashboard');
      } else if (user.role === 'HOSPITAL') {
        navigate('/hospital/dashboard');
      } else {
        navigate('/requester/dashboard');
      }
    } catch (err) {
      if (!err.response) {
        setError('Cannot reach the backend server. Please make sure the Lifeline backend is running on port 8000.');
      } else {
        const msg =
          err.response?.data?.message ||
          err.response?.data?.detail ||
          'Invalid email or password. Please verify your credentials.';
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const fillDemoAccount = (demoEmail, demoPw) => {
    setEmail(demoEmail);
    setPassword(demoPw);
    setError('');
  };

  return (
    <div
      className="py-5 min-vh-100 d-flex align-items-center"
      style={{
        boxSizing: 'border-box',
        backgroundColor: '#FDF2F2'
      }}
    >
      <div
        className="container px-3"
        style={{
          boxSizing: 'border-box',
          maxWidth: '480px',
          width: '100%'
        }}
      >
        <div className="text-center mb-4">
          <Link to="/" className="d-inline-flex align-items-center gap-2 text-decoration-none mb-2">
            <span className="brand-logo-badge">
              <BsDropletFill />
            </span>
            <span className="fw-bolder fs-3 text-dark">
              Life<span className="text-danger">Line</span>
            </span>
          </Link>
          <h4 className="fw-bold text-dark mb-1">Welcome Back</h4>
          <p className="text-muted small mb-0">
            Sign in to your account to manage blood requests &amp; donations
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="bc-card bg-white"
          style={{
            boxSizing: 'border-box',
            width: '100%',
            padding: 'clamp(1.5rem, 4vw, 2.25rem)',
            borderRadius: '18px',
            boxShadow: '0 10px 30px -8px rgba(120, 20, 20, 0.08)'
          }}
        >
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="alert alert-danger d-flex align-items-center gap-2 small py-2.5 px-3 mb-3"
                style={{ boxSizing: 'border-box', borderRadius: '12px' }}
                role="alert"
              >
                <BsExclamationCircleFill className="flex-shrink-0" />
                <div>{error}</div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleLogin} noValidate={false}>
            <div className="mb-3" style={{ boxSizing: 'border-box' }}>
              <label htmlFor="login-email" className="form-label small fw-bold text-secondary mb-1.5">
                Email Address
              </label>
              <div className="input-group" style={{ boxSizing: 'border-box' }}>
                <span
                  className="input-group-text bg-light text-muted border-end-0 d-flex align-items-center justify-content-center"
                  style={{ minHeight: '44px', paddingInline: '14px' }}
                >
                  <BsEnvelopeFill size={14} aria-hidden="true" />
                </span>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  className="form-control border-start-0"
                  style={{ boxSizing: 'border-box', height: '44px', padding: '10px 14px' }}
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-4" style={{ boxSizing: 'border-box' }}>
              <div className="d-flex justify-content-between align-items-center mb-1.5">
                <label htmlFor="login-password" className="form-label small fw-bold text-secondary mb-0">
                  Password
                </label>
                <button
                  type="button"
                  className="btn btn-link p-0 text-decoration-none small text-danger fw-semibold"
                  style={{ fontSize: '0.8rem' }}
                  onClick={() => setShowForgotModal(true)}
                >
                  Forgot password?
                </button>
              </div>
              <div className="input-group" style={{ boxSizing: 'border-box' }}>
                <span
                  className="input-group-text bg-light text-muted border-end-0 d-flex align-items-center justify-content-center"
                  style={{ minHeight: '44px', paddingInline: '14px' }}
                >
                  <BsLockFill size={14} aria-hidden="true" />
                </span>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  className="form-control border-start-0 border-end-0"
                  style={{ boxSizing: 'border-box', height: '44px', padding: '10px 12px' }}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="input-group-text bg-white text-muted border-start-0 d-flex align-items-center justify-content-center"
                  style={{ minHeight: '44px', minWidth: '44px', cursor: 'pointer' }}
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? 'Hide password' : 'Show password'}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <BsEyeSlashFill size={15} /> : <BsEyeFill size={15} />}
                </button>
              </div>
            </div>

            {showForgotModal && (
              <div
                className="alert alert-info py-2.5 px-3 small rounded-3 mb-3 d-flex align-items-start gap-2 border"
                style={{ boxSizing: 'border-box' }}
              >
                <BsInfoCircleFill className="text-info mt-1 flex-shrink-0" />
                <div>
                  <strong>Password Recovery:</strong> For clinical and donor identity protection, password resets are verified via SMS/Email OTP or directly through the 24/7 hotline <strong>1800-120-BLOOD</strong> (help@bloodconnect.org).
                  <div className="mt-2 text-end">
                    <button type="button" className="btn btn-xs btn-outline-info" onClick={() => setShowForgotModal(false)}>
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-blood w-100 fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm"
              style={{ boxSizing: 'border-box', minHeight: '46px', padding: '10px 18px', borderRadius: '12px' }}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <BsBoxArrowInRight />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Credentials for Reviewers & Testing */}
          <div className="mt-4 pt-3 border-top" style={{ boxSizing: 'border-box' }}>
            <small
              className="fw-bold text-muted d-block text-center mb-3"
              style={{ fontSize: '0.7rem', letterSpacing: '0.04em' }}
            >
              ONE-CLICK DEMO ACCOUNTS FOR EVALUATION
            </small>
            <div className="d-flex flex-column gap-2">
              <button
                type="button"
                className="btn btn-outline-danger btn-sm text-start d-flex justify-content-between align-items-center gap-2"
                style={{ boxSizing: 'border-box', padding: '10px 14px', borderRadius: '12px' }}
                onClick={() => fillDemoAccount('donor@bloodconnect.org', 'Donor123!')}
              >
                <div>
                  <strong className="d-block text-danger">Demo Donor: Arjun Mehta (O+)</strong>
                  <span className="text-muted" style={{ fontSize: '0.75rem' }}>donor@bloodconnect.org</span>
                </div>
                <span className="badge bg-danger-subtle text-danger">DONOR</span>
              </button>
              <button
                type="button"
                className="btn btn-outline-primary btn-sm text-start d-flex justify-content-between align-items-center gap-2"
                style={{ boxSizing: 'border-box', padding: '10px 14px', borderRadius: '12px' }}
                onClick={() => fillDemoAccount('requester@bloodconnect.org', 'Requester123!')}
              >
                <div>
                  <strong className="d-block text-primary">Demo Requester: Priya Deshmukh</strong>
                  <span className="text-muted" style={{ fontSize: '0.75rem' }}>requester@bloodconnect.org</span>
                </div>
                <span className="badge bg-primary-subtle text-primary">REQUESTER</span>
              </button>
              <button
                type="button"
                className="btn btn-outline-success btn-sm text-start d-flex justify-content-between align-items-center gap-2"
                style={{ boxSizing: 'border-box', padding: '10px 14px', borderRadius: '12px' }}
                onClick={() => fillDemoAccount('apollo@bloodconnect.org', 'Hospital123!')}
              >
                <div>
                  <strong className="d-block text-success">Demo Hospital: Apollo Hospital Chennai</strong>
                  <span className="text-muted" style={{ fontSize: '0.75rem' }}>apollo@bloodconnect.org</span>
                </div>
                <span className="badge bg-success-subtle text-success">HOSPITAL</span>
              </button>
              <button
                type="button"
                className="btn btn-outline-dark btn-sm text-start d-flex justify-content-between align-items-center gap-2"
                style={{ boxSizing: 'border-box', padding: '10px 14px', borderRadius: '12px' }}
                onClick={() => fillDemoAccount('admin@bloodconnect.org', 'AdminPassword123!')}
              >
                <div>
                  <strong className="d-block text-dark">Demo Admin: Dr. Sarah Sharma</strong>
                  <span className="text-muted" style={{ fontSize: '0.75rem' }}>admin@bloodconnect.org</span>
                </div>
                <span className="badge bg-dark-subtle text-dark">ADMIN</span>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="text-center mt-4">
          <span className="text-muted small">Don't have an account yet? </span>
          <Link to="/register" className="text-danger fw-bold text-decoration-none small">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
