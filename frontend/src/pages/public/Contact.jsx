import React, { useState } from 'react';
import { BsTelephoneFill, BsEnvelopeFill, BsGeoAltFill, BsSendFill, BsCheckCircleFill, BsHeadset, BsExclamationCircleFill } from 'react-icons/bs';
import api from '../../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      await api.post('/contact', formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '', phone: '' });
    } catch (err) {
      setErrorMsg(err?.response?.data?.message || err?.response?.data?.detail || 'Failed to send message. Please try calling our 24/7 helpline.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5 bg-light min-vh-100">
      <div className="container">
        <div className="text-center max-w-700 mx-auto mb-5">
          <span className="text-danger fw-bold small text-uppercase tracking-wider">Get in Touch</span>
          <h1 className="fw-extrabold text-dark mb-2">Emergency Support & Contact</h1>
          <p className="text-muted small">
            Have questions regarding donor enrollment, hospital API integration, or urgent coordination? Reach out anytime.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          <div className="col-lg-4">
            <div className="bc-card p-4 bg-white h-100 shadow-sm d-flex flex-column gap-4">
              <div className="d-flex align-items-start gap-3">
                <span className="p-3 bg-danger-subtle text-danger rounded-circle fs-5">
                  <BsTelephoneFill />
                </span>
                <div>
                  <h6 className="fw-bold mb-1">Emergency 24/7 Hotline</h6>
                  <p className="text-danger fw-bold mb-0">1800-120-BLOOD</p>
                  <small className="text-muted">Toll-free across all Indian States & UTs</small>
                </div>
              </div>

              <div className="d-flex align-items-start gap-3">
                <span className="p-3 bg-primary-subtle text-primary rounded-circle fs-5">
                  <BsEnvelopeFill />
                </span>
                <div>
                  <h6 className="fw-bold mb-1">Email Coordinator</h6>
                  <p className="text-dark fw-semibold mb-0">help@bloodconnect.org</p>
                  <small className="text-muted">Response within 15 minutes</small>
                </div>
              </div>

              <div className="d-flex align-items-start gap-3">
                <span className="p-3 bg-success-subtle text-success rounded-circle fs-5">
                  <BsGeoAltFill />
                </span>
                <div>
                  <h6 className="fw-bold mb-1">India Headquarters</h6>
                  <p className="text-muted mb-0 small">
                    National Transfusion Grid, Connaught Place, New Delhi, Delhi 110001, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="bc-card p-4 p-lg-5 bg-white shadow-sm">
              <h4 className="fw-bold mb-3">Send a Message</h4>

              {errorMsg && (
                <div className="alert alert-danger d-flex align-items-center gap-2 py-2.5 small mb-3" role="alert">
                  <BsExclamationCircleFill size={16} className="flex-shrink-0" />
                  <div>{errorMsg}</div>
                </div>
              )}

              {submitted ? (
                <div className="p-4 bg-success-subtle border border-success-subtle rounded-3 text-center">
                  <BsCheckCircleFill className="text-success mb-2" size={36} />
                  <h5 className="fw-bold text-dark mb-1">Message Received!</h5>
                  <p className="text-secondary small mb-3">
                    Thank you. Your message has been safely recorded in our database and forwarded to our on-call coordinator team.
                  </p>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-success rounded-pill fw-semibold px-3"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Your Name</label>
                      <input
                        type="text"
                        className="form-control"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter Your Name"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Email Address</label>
                      <input
                        type="email"
                        className="form-control"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Enter Your Email"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Contact Phone (Optional)</label>
                      <input
                        type="tel"
                        className="form-control"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Subject</label>
                      <input
                        type="text"
                        className="form-control"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Hospital Partnership / Donor Question"
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-bold">Message</label>
                      <textarea
                        className="form-control"
                        rows="4"
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Provide details about your inquiry..."
                      />
                    </div>
                    <div className="col-12">
                      <button
                        type="submit"
                        className="btn btn-blood fw-bold px-4 d-flex align-items-center gap-2"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm" role="status" />
                            <span>Sending Message...</span>
                          </>
                        ) : (
                          <>
                            <BsSendFill size={14} /> Send Message
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
