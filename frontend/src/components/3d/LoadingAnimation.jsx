import React from 'react';
import { BsDropletFill } from 'react-icons/bs';

/**
 * LoadingAnimation - Lightweight 3D-styled medical pulse loader.
 * Renders an animated blood drop with glowing heartbeat pulse rings.
 */
const LoadingAnimation = ({
  size = 56,
  message = 'Loading...',
  className = ''
}) => {
  return (
    <div className={`d-flex flex-column align-items-center justify-content-center py-4 ${className}`}>
      <div 
        className="position-relative d-inline-flex align-items-center justify-content-center"
        style={{ width: size, height: size }}
      >
        {/* Pulsing Outer Medical Ring */}
        <div 
          className="position-absolute rounded-circle blood-pulse-ring-1"
          style={{
            width: size * 1.35,
            height: size * 1.35,
            border: '2px solid rgba(198, 40, 40, 0.45)',
            pointerEvents: 'none'
          }}
        />

        {/* Floating Blood Drop Icon */}
        <div 
          className="rounded-circle d-flex align-items-center justify-content-center blood-drop-floating-body shadow-sm"
          style={{
            width: size,
            height: size,
            background: 'linear-gradient(135deg, #EF4444 0%, #C62828 100%)',
            color: '#FFFFFF'
          }}
        >
          <BsDropletFill size={size * 0.48} />
        </div>
      </div>

      {message && (
        <span 
          className="text-muted small fw-medium mt-3"
          style={{ letterSpacing: '0.02em', fontSize: '13px' }}
        >
          {message}
        </span>
      )}
    </div>
  );
};

export default LoadingAnimation;

