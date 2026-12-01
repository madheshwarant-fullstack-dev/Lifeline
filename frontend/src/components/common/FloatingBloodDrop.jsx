import React from 'react';

/**
 * FloatingBloodDrop - A clean, realistic vector healthcare blood drop animation.
 * Features an organic teardrop curve, soft specular reflection,
 * radiating pulse wave, and gentle floating animation.
 * 100% GPU-accelerated and respects prefers-reduced-motion.
 */
const FloatingBloodDrop = ({
  size = 64,
  bloodGroup = '',
  showPulse = true,
  className = '',
  glowColor = 'rgba(198, 40, 40, 0.4)'
}) => {
  return (
    <div
      className={`floating-blood-drop-wrapper position-relative d-inline-flex align-items-center justify-content-center ${className}`}
      style={{
        width: `${size}px`,
        height: `${size * 1.25}px`,
        pointerEvents: 'none',
        userSelect: 'none'
      }}
      aria-hidden="true"
    >
      {/* Radiating Heartbeat Glow Rings */}
      {showPulse && (
        <>
          <div
            className="blood-pulse-ring blood-pulse-ring-1 position-absolute"
            style={{
              width: `${size * 1.2}px`,
              height: `${size * 1.2}px`,
              borderRadius: '50%',
              backgroundColor: glowColor,
              zIndex: 0
            }}
          />
          <div
            className="blood-pulse-ring blood-pulse-ring-2 position-absolute"
            style={{
              width: `${size * 1.5}px`,
              height: `${size * 1.5}px`,
              borderRadius: '50%',
              backgroundColor: glowColor,
              zIndex: 0
            }}
          />
        </>
      )}

      {/* Floating Animated Teardrop Container */}
      <div
        className="blood-drop-floating-body position-relative d-flex align-items-center justify-content-center"
        style={{ width: `${size}px`, height: `${size * 1.25}px`, zIndex: 1 }}
      >
        <svg
          viewBox="0 0 100 130"
          width="100%"
          height="100%"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: 'drop-shadow(0 6px 14px rgba(198, 40, 40, 0.35))' }}
        >
          <defs>
            {/* Primary Blood Red Gradient */}
            <linearGradient id="lifelineBloodGrad" x1="20" y1="10" x2="80" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="45%" stopColor="#DC2626" />
              <stop offset="85%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>

            {/* Specular Light Reflection */}
            <linearGradient id="specularGlint" x1="30" y1="20" x2="45" y2="70" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            {/* Ambient Radial Fill */}
            <radialGradient id="innerCoreGlow" cx="50" cy="85" r="45" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F87171" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#991B1B" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Realistic Teardrop Path */}
          <path
            d="M 50 8
               C 50 8, 22 55, 12 78
               C 2 101, 19 124, 50 124
               C 81 124, 98 101, 88 78
               C 78 55, 50 8, 50 8 Z"
            fill="url(#lifelineBloodGrad)"
          />

          {/* Inner Core Warmth */}
          <ellipse cx="50" cy="88" rx="30" ry="26" fill="url(#innerCoreGlow)" />

          {/* Smooth Curvature Specular Glint */}
          <path
            d="M 44 26
               C 38 42, 26 62, 23 80
               C 21 90, 24 96, 27 94
               C 30 92, 32 82, 35 72
               C 40 56, 48 38, 47 30
               C 46 25, 45 23, 44 26 Z"
            fill="url(#specularGlint)"
          />

          {/* Secondary Micro Sparkle */}
          <ellipse cx="68" cy="95" rx="5" ry="3.5" transform="rotate(-25 68 95)" fill="#FFFFFF" fillOpacity="0.4" />
        </svg>

        {/* Optional Blood Group or Heartbeat Overlay */}
        {bloodGroup && (
          <span
            className="position-absolute text-white fw-bolder font-monospace"
            style={{
              top: '60%',
              fontSize: `${size * 0.28}px`,
              letterSpacing: '-0.03em',
              textShadow: '0 1px 3px rgba(0,0,0,0.6)'
            }}
          >
            {bloodGroup}
          </span>
        )}
      </div>
    </div>
  );
};

export default FloatingBloodDrop;

