import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import TiltCard from '../../components/3d/TiltCard';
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
      const user = await login({ email, password });
      
      const destination = location.state?.from?.pathname;
      if (destination) {
        navigate(destination, { replace: true });
      } else {
        if (user.role === 'ADMIN') navigate('/admin');
        else if (user.role === 'DONOR') navigate('/donor/dashboard');
        else navigate('/requester/dashboard');
      }
    } catch (err) {
      if (!err.response) {
        setError('Cannot reach the backend server. Please make sure the Lifeline backend is running and reachable.');
      } else {
        const msg = err.response?.data?.message || 'Invalid email or password. Please verify your credentials.';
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
    <div className="py-5 bg-light min-vh-100 d-flex align-items-center">
      <div className="container" style={{ maxWidth: '480px' }}>
        <div className="text-center mb-4">
          <Link to="/" className="d-inline-flex align-items-center gap-2 text-decoration-none mb-2">
            <span className="brand-logo-badge">
              <BsDropletFill />
            </span>
            <span className="fw-bolder fs-3 text-dark">
              Life<span className="text-danger">Line</span>
            </span>
          </Link>
          <h4 className="fw-bold text-dark">Welcome Back</h4>
          <p className="text-muted small">Sign in to your account to manage blood requests & donations</p>
        </div>

        <TiltCard maxTilt={3.5} glareOpacity={0.14} className="rounded-3">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="bc-card p-4 p-sm-5 bg-white shadow-sm"
          >
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="alert alert-danger d-flex align-items-center gap-2 small py-2.5 mb-3"
                role="alert"
              >
                <BsExclamationCircleFill className="flex-shrink-0" />
                <div>{error}</div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light text-muted border-end-0">
                  <BsEnvelopeFill size={14} />
                </span>
                <input
                  type="email"
                  className="form-control border-start-0"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <label className="form-label small fw-bold text-secondary mb-0">Password</label>
                <button
                  type="button"
                  className="btn btn-link p-0 text-decoration-none small text-danger fw-semibold"
                  style={{ fontSize: '12px' }}
                  onClick={() => setShowForgotModal(true)}
                >
                  Forgot password?
                </button>
              </div>
              <div className="input-group">
                <span className="input-group-text bg-light text-muted border-end-0">
                  <BsLockFill size={14} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control border-start-0 border-end-0"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="input-group-text bg-white text-muted border-start-0 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? 'Hide password' : 'Show password'}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <BsEyeSlashFill size={15} /> : <BsEyeFill size={15} />}
                </button>
              </div>
            </div>

            {showForgotModal && (
              <div className="alert alert-info py-2.5 px-3 small rounded-3 mb-3 d-flex align-items-start gap-2 border">
                <BsInfoCircleFill className="text-info mt-1 flex-shrink-0" />
                <div>
                  <strong>Password Recovery:</strong> For clinical and donor identity protection, password resets are verified via SMS/Email OTP or directly through the 24/7 hotline <strong>1800-120-BLOOD</strong> (help@bloodconnect.org).
                  <div className="mt-1 text-end">
                    <button type="button" className="btn btn-xs btn-outline-info" onClick={() => setShowForgotModal(false)}>
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-blood w-100 py-2.5 fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <BsBoxArrowInRight /> Sign In
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Credentials for Reviewers & Testing */}
          <div className="mt-4 pt-3 border-top">
            <small className="fw-bold text-muted d-block text-center mb-2" style={{ fontSize: '11px', letterSpacing: '0.3px' }}>
              ONE-CLICK DEMO ACCOUNTS FOR EVALUATION:
            </small>
            <div className="d-flex flex-column gap-2">
              <button
                type="button"
                className="btn btn-outline-danger btn-sm text-start py-2 px-3 small d-flex justify-content-between align-items-center"
                onClick={() => fillDemoAccount('donor@bloodconnect.org', 'Donor123!')}
              >
                <div>
                  <strong className="d-block text-danger">Demo Donor: Arjun Mehta (O+)</strong>
                  <span className="text-muted" style={{ fontSize: '11px' }}>donor@bloodconnect.org</span>
                </div>
                <span className="badge bg-danger-subtle text-danger">DONOR</span>
              </button>
              <button
                type="button"
                className="btn btn-outline-primary btn-sm text-start py-2 px-3 small d-flex justify-content-between align-items-center"
                onClick={() => fillDemoAccount('requester@bloodconnect.org', 'Requester123!')}
              >
                <div>
                  <strong className="d-block text-primary">Demo Requester: Priya Deshmukh</strong>
                  <span className="text-muted" style={{ fontSize: '11px' }}>requester@bloodconnect.org</span>
                </div>
                <span className="badge bg-primary-subtle text-primary">REQUESTER</span>
              </button>
              <button
                type="button"
                className="btn btn-outline-success btn-sm text-start py-2 px-3 small d-flex justify-content-between align-items-center"
                onClick={() => fillDemoAccount('apollo@bloodconnect.org', 'Hospital123!')}
              >
                <div>
                  <strong className="d-block text-success">Demo Hospital: Apollo Hospital Chennai</strong>
                  <span className="text-muted" style={{ fontSize: '11px' }}>apollo@bloodconnect.org</span>
                </div>
                <span className="badge bg-success-subtle text-success">HOSPITAL</span>
              </button>
              <button
                type="button"
                className="btn btn-outline-dark btn-sm text-start py-2 px-3 small d-flex justify-content-between align-items-center"
                onClick={() => fillDemoAccount('admin@bloodconnect.org', 'AdminPassword123!')}
              >
                <div>
                  <strong className="d-block text-dark">Demo Admin: Dr. Sarah Sharma</strong>
                  <span className="text-muted" style={{ fontSize: '11px' }}>admin@bloodconnect.org</span>
                </div>
                <span className="badge bg-dark-subtle text-dark">ADMIN</span>
              </button>
            </div>
          </div>
        </motion.div>
      </TiltCard>

        <div className="text-center mt-3">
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
