import React from 'react';
import { useNotifications } from '../../context/NotificationContext';
import { BsBellFill, BsCheckAll, BsExclamationTriangleFill, BsCheckCircleFill, BsInfoCircleFill } from 'react-icons/bs';
import { motion, AnimatePresence } from 'framer-motion';

const DonorNotifications = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <div>
          <h2 className="fw-bold mb-1">Notification Center</h2>
          <p className="text-muted small mb-0">
            Real-time emergency broadcasts, request alerts, and donation updates.
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            className="btn btn-outline-danger btn-sm rounded-pill fw-semibold d-flex align-items-center gap-1.5"
            onClick={markAllAsRead}
          >
            <BsCheckAll size={15} /> Mark All as Read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <motion.div 
          className="bc-card p-5 bg-white text-center rounded-3 border"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
        >
          <BsBellFill className="text-muted mb-3" size={36} />
          <h5 className="fw-bold text-dark">No Notifications</h5>
          <p className="text-muted small mb-0">You're all caught up! When new alerts occur, they will appear here.</p>
        </motion.div>
      ) : (
        <div className="d-flex flex-column gap-2.5">
          <AnimatePresence mode="popLayout">
            {notifications.map((n, idx) => {
              const isEmergency = n.type === 'EMERGENCY';
              return (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -24, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.3) }}
                  className={`bc-card p-3.5 transition-all hover-lift-sm ${!n.isRead ? 'bg-white card-red-soft shadow-xs' : 'bg-light bg-opacity-50 border'}`}
                >
                  <div className="d-flex justify-content-between align-items-start gap-3">
                    <div className="d-flex align-items-start gap-3">
                      <span className={`p-2 rounded-circle fs-6 flex-shrink-0 ${isEmergency ? 'bg-danger text-white live-pulse-badge' : 'bg-danger-subtle text-danger'}`}>
                        {isEmergency ? <BsExclamationTriangleFill /> : <BsBellFill />}
                      </span>
                      <div>
                        <h6 className={`fw-bold mb-1 ${isEmergency ? 'text-danger' : 'text-dark'}`}>
                          {n.title}
                        </h6>
                        <p className="text-secondary small mb-1">{n.message}</p>
                        <small className="text-muted" style={{ fontSize: '11px' }}>
                          {new Date(n.createdAt).toLocaleString()}
                        </small>
                      </div>
                    </div>

                    {!n.isRead && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary py-1 px-2.5 small flex-shrink-0"
                        onClick={() => markAsRead(n.id)}
                      >
                        Mark Read
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
};

export default DonorNotifications;
