import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BsCheckLg, BsHeartPulseFill } from 'react-icons/bs';

/**
 * SuccessAnimation - Delightful 3D-styled micro-interaction for successful clinical operations.
 * Used for successful donation acceptance, health screening pass, request broadcasts, etc.
 */
const SuccessAnimation = ({
  title = 'Action Successful',
  message = 'Your transfusion request has been recorded.',
  onDismiss,
  actionButton
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: -10 }}
      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      className="p-4 p-md-5 bg-white rounded-4 border shadow-lg text-center position-relative overflow-hidden"
      style={{ maxWidth: '440px', margin: '0 auto' }}
    >
      {/* Background Soft Glow */}
      <div
        className="position-absolute top-50 start-50 translate-middle pointer-events-none"
        style={{
          width: '260px',
          height: '260px',
          background: 'radial-gradient(circle, rgba(22, 163, 74, 0.12) 0%, rgba(255, 255, 255, 0) 70%)',
          zIndex: 0
        }}
      />

      <div className="position-relative" style={{ zIndex: 1 }}>
        {/* Animated Checkmark Circle with Expanding Ripple */}
        <div className="position-relative d-inline-flex align-items-center justify-content-center mb-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.15, 1] }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="rounded-circle d-flex align-items-center justify-content-center shadow-md"
            style={{
              width: 72,
              height: 72,
              background: 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)',
              color: '#FFFFFF'
            }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 350 }}
            >
              <BsCheckLg size={36} />
            </motion.div>
          </motion.div>

          {/* Pulse Ripple Ring */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0.8 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 0.6 }}
            className="position-absolute rounded-circle border border-success border-2 pointer-events-none"
            style={{ width: 72, height: 72 }}
          />
        </div>

        <h4 className="fw-bold text-dark mb-2">{title}</h4>
        <p className="text-secondary small mb-4">{message}</p>

        <div className="d-flex justify-content-center gap-2">
          {actionButton}
          {onDismiss && (
            <button
              type="button"
              className="btn btn-light border rounded-pill px-4"
              onClick={onDismiss}
            >
              Dismiss
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default SuccessAnimation;

