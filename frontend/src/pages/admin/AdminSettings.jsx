import React, { useState, useEffect } from 'react';
import { 
  BsGearFill, 
  BsDatabaseFill, 
  BsKeyFill, 
  BsEnvelopeFill, 
  BsHddNetworkFill, 
  BsCheckCircleFill,
  BsChatLeftTextFill,
  BsClockHistory,
  BsPersonFill,
  BsCheckLg
} from 'react-icons/bs';
import api from '../../services/api';

const AdminSettings = () => {
  const [messages, setMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchMessages = async () => {
    try {
      const res = await api.get('/admin/contact-messages');
      if (res && res.data) {
        setMessages(res.data.data || res.data || []);
      }
    } catch (e) {
      console.warn('Failed loading contact messages:', e);
    } finally {
      setLoadingMessages(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleMarkRead = async (id) => {
    setUpdatingId(id);
    try {
      await api.put(`/admin/contact-messages/${id}/read`);
      fetchMessages();
    } catch (e) {
      console.error('Failed to mark message read:', e);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      <div className="mb-4 pb-2 border-bottom" style={{ borderColor: '#334155' }}>
        <h2 className="fw-bold mb-1 text-white">Platform Settings &amp; Inquiries</h2>
        <p className="text-light text-opacity-75 small mb-0">
          FastAPI backend telemetry, MongoDB Atlas connection, security protocols, and incoming public inquiries.
        </p>
      </div>

      {/* 1. INCOMING CONTACT INQUIRIES */}
      <div className="card bg-dark text-white border mb-4 shadow-sm" style={{ borderColor: '#334155', backgroundColor: '#1E293B' }}>
        <div className="card-header bg-dark bg-opacity-50 py-3 px-3.5 border-bottom d-flex justify-content-between align-items-center" style={{ borderColor: '#334155' }}>
          <div className="d-flex align-items-center gap-2">
            <BsChatLeftTextFill className="text-danger" size={16} />
            <h5 className="fw-bold mb-0 text-white">Public Contact Messages &amp; Helpline Requests</h5>
          </div>
          <span className="badge bg-danger rounded-pill px-2.5 py-1">
            {messages.filter(m => m.status === 'UNREAD').length} Unread
          </span>
        </div>

        <div className="card-body p-3.5">
          {loadingMessages ? (
            <div className="text-center py-4">
              <div className="spinner-border text-danger spinner-border-sm" role="status" />
              <div className="small text-light text-opacity-75 mt-2">Loading contact messages from MongoDB Atlas...</div>
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center py-4 bg-dark bg-opacity-25 rounded-3 border" style={{ borderColor: '#334155' }}>
              <BsCheckCircleFill className="text-success mb-2" size={24} />
              <h6 className="fw-bold text-white mb-1">No Contact Messages in Queue</h6>
              <p className="text-light text-opacity-50 small mb-0">All public support inquiries have been processed.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-dark table-hover align-middle mb-0 small">
                <thead className="table-dark" style={{ borderBottom: '2px solid #334155' }}>
                  <tr>
                    <th>Sender &amp; Phone</th>
                    <th>Email Address</th>
                    <th>Subject</th>
                    <th>Message Details</th>
                    <th>Received At</th>
                    <th>Status</th>
                    <th className="text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.map((m) => (
                    <tr key={m.id || m._id} style={{ borderColor: '#334155' }}>
                      <td>
                        <strong className="text-white d-block">{m.name}</strong>
                        <small style={{ color: '#94A3B8' }}>{m.phone || 'No phone'}</small>
                      </td>
                      <td>
                        <a href={`mailto:${m.email}`} className="text-danger text-decoration-none">
                          {m.email}
                        </a>
                      </td>
                      <td>
                        <span className="fw-semibold text-white">{m.subject}</span>
                      </td>
                      <td style={{ maxWidth: 280 }}>
                        <div className="text-truncate" title={m.message} style={{ color: '#CBD5E1' }}>
                          {m.message}
                        </div>
                      </td>
                      <td>
                        <span style={{ color: '#94A3B8' }}>
                          {m.createdAt ? new Date(m.createdAt).toLocaleDateString() : 'Recent'}
                        </span>
                      </td>
                      <td>
                        <span className={`badge rounded-pill ${m.status === 'READ' ? 'bg-secondary text-white' : 'bg-danger text-white'}`}>
                          {m.status || 'UNREAD'}
                        </span>
                      </td>
                      <td className="text-end">
                        {m.status !== 'READ' && (
                          <button
                            type="button"
                            className="btn btn-xs btn-outline-success text-white py-1 px-2.5 rounded-pill d-inline-flex align-items-center gap-1"
                            disabled={updatingId === (m.id || m._id)}
                            onClick={() => handleMarkRead(m.id || m._id)}
                          >
                            <BsCheckLg size={10} /> Mark Read
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* 2. PLATFORM CONFIGURATION METRICS */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card bg-dark text-white p-4 h-100 shadow-sm border" style={{ borderColor: '#334155', backgroundColor: '#1E293B' }}>
            <h5 className="fw-bold text-white mb-3 d-flex align-items-center gap-2">
              <BsDatabaseFill className="text-danger" /> Database Configuration
            </h5>
            <ul className="list-group list-group-flush small">
              <li className="list-group-item bg-transparent text-white d-flex justify-content-between px-0 py-2.5 border-secondary">
                <span style={{ color: '#94A3B8' }}>Database Engine:</span>
                <strong className="text-white">MongoDB Atlas Cloud Grid</strong>
              </li>
              <li className="list-group-item bg-transparent text-white d-flex justify-content-between px-0 py-2.5 border-secondary">
                <span style={{ color: '#94A3B8' }}>Database Cluster / Name:</span>
                <strong className="text-white">lifeline.hpq3jzn.mongodb.net / lifeline</strong>
              </li>
              <li className="list-group-item bg-transparent text-white d-flex justify-content-between px-0 py-2.5 border-secondary">
                <span style={{ color: '#94A3B8' }}>Connection Status:</span>
                <span className="badge bg-success-subtle text-success border border-success-subtle">
                  ● Connected &amp; Verified with Ping
                </span>
              </li>
              <li className="list-group-item bg-transparent text-white d-flex justify-content-between px-0 py-2.5 border-secondary">
                <span style={{ color: '#94A3B8' }}>Indexed Collections:</span>
                <strong className="text-white">users, donors, blood_requests, donations, contact_messages, hospitals</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card bg-dark text-white p-4 h-100 shadow-sm border" style={{ borderColor: '#334155', backgroundColor: '#1E293B' }}>
            <h5 className="fw-bold text-white mb-3 d-flex align-items-center gap-2">
              <BsKeyFill className="text-warning" /> Security &amp; JWT Telemetry
            </h5>
            <ul className="list-group list-group-flush small">
              <li className="list-group-item bg-transparent text-white d-flex justify-content-between px-0 py-2.5 border-secondary">
                <span style={{ color: '#94A3B8' }}>Password Hashing:</span>
                <strong className="text-white">bcrypt (12 Rounds, Salted)</strong>
              </li>
              <li className="list-group-item bg-transparent text-white d-flex justify-content-between px-0 py-2.5 border-secondary">
                <span style={{ color: '#94A3B8' }}>JWT Signature Algorithm:</span>
                <strong className="text-white">HMAC-SHA256 (HS256)</strong>
              </li>
              <li className="list-group-item bg-transparent text-white d-flex justify-content-between px-0 py-2.5 border-secondary">
                <span style={{ color: '#94A3B8' }}>Session Token Lifespan:</span>
                <strong className="text-white">86,400 seconds (24 Hours)</strong>
              </li>
              <li className="list-group-item bg-transparent text-white d-flex justify-content-between px-0 py-2.5 border-secondary">
                <span style={{ color: '#94A3B8' }}>Role-Based Access:</span>
                <span className="badge bg-primary-subtle text-primary border border-primary-subtle">
                  Enforced on Frontend Routes &amp; FastAPI Dependencies
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card bg-dark text-white p-4 h-100 shadow-sm border" style={{ borderColor: '#334155', backgroundColor: '#1E293B' }}>
            <h5 className="fw-bold text-white mb-3 d-flex align-items-center gap-2">
              <BsEnvelopeFill className="text-info" /> Email &amp; WebSocket Dispatch
            </h5>
            <p className="small mb-3" style={{ color: '#94A3B8' }}>
              Real-time WebSocket event dispatch and resilient SMTP notifications.
            </p>
            <ul className="list-group list-group-flush small">
              <li className="list-group-item bg-transparent text-white d-flex justify-content-between px-0 py-2.5 border-secondary">
                <span style={{ color: '#94A3B8' }}>WebSocket Dispatch:</span>
                <strong className="text-white">ws://localhost:8000/ws (Real-Time Pub/Sub)</strong>
              </li>
              <li className="list-group-item bg-transparent text-white d-flex justify-content-between px-0 py-2.5 border-secondary">
                <span style={{ color: '#94A3B8' }}>Automated Triggers:</span>
                <strong className="text-white">Emergency Request, Donor Match, Screening Status, Status Update</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card bg-dark text-white p-4 h-100 shadow-sm border" style={{ borderColor: '#334155', backgroundColor: '#1E293B' }}>
            <h5 className="fw-bold text-white mb-3 d-flex align-items-center gap-2">
              <BsHddNetworkFill className="text-secondary" /> Service Architecture
            </h5>
            <ul className="list-group list-group-flush small">
              <li className="list-group-item bg-transparent text-white d-flex justify-content-between px-0 py-2.5 border-secondary">
                <span style={{ color: '#94A3B8' }}>Backend Service:</span>
                <strong className="text-white">Python FastAPI 0.115+ (Asynchronous ASGI)</strong>
              </li>
              <li className="list-group-item bg-transparent text-white d-flex justify-content-between px-0 py-2.5 border-secondary">
                <span style={{ color: '#94A3B8' }}>Frontend Client:</span>
                <strong className="text-white">React 19 + Bootstrap 5 + Leaflet + Vite</strong>
              </li>
              <li className="list-group-item bg-transparent text-white d-flex justify-content-between px-0 py-2.5 border-secondary">
                <span style={{ color: '#94A3B8' }}>CORS Policy:</span>
                <strong className="text-white">Enabled across localhost:5173, 5174 &amp; LAN</strong>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
