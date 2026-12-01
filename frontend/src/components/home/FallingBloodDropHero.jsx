import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BloodDrop3D from '../3d/BloodDrop3D';

/**
 * FallingBloodDropHero
 * Signature Falling Blood Drop Animation for the Lifeline Hero Section.
 * 
 * Features:
 * - Recognizable red blood drop falling gently from top of hero section.
 * - Landing with subtle squash & expanding concentric ripple rings.
 * - Post-landing gentle floating buoyancy and subtle biological heartbeat pulse.
 * - Dynamic floor shadow scaling with drop altitude.
 * - Soft red circular background disc with subtle medical border.
 * - Floating healthcare telemetry badges powered by Bootstrap Icons.
 * - Interactive click-to-splash and mode switcher (Vector Falling Drop / 3D Parametric).
 */
const FallingBloodDropHero = ({ activeDonorsCount = 0 }) => {
  const [hasLanded, setHasLanded] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [viewMode, setViewMode] = useState('vector'); // 'vector' | '3d'
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // The drop takes ~850ms to fall and impact
    const timer = setTimeout(() => {
      setHasLanded(true);
    }, 850);
    return () => clearTimeout(timer);
  }, [rippleKey]);

  // Trigger interactive splash & ripple on click
  const handleDropClick = () => {
    setHasLanded(false);
    setRippleKey((prev) => prev + 1);
  };

  return (
    <div className="position-relative w-100 d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '440px' }}>
      
      {/* View Mode Switcher Pill */}
      <div 
        className="position-absolute top-0 end-0 d-inline-flex align-items-center p-1 bg-white rounded-pill border shadow-xs" 
        style={{ zIndex: 10, fontSize: '11px' }}
      >
        <button
          type="button"
          className={`btn btn-xs rounded-pill px-2.5 py-1 fw-semibold transition-all ${viewMode === 'vector' ? 'btn-blood text-white shadow-xs' : 'btn-link text-muted text-decoration-none'}`}
          onClick={() => setViewMode('vector')}
          title="Signature Falling Blood Drop Animation"
        >
          <i className="bi bi-droplet-fill me-1"></i> Motion Drop
        </button>
        <button
          type="button"
          className={`btn btn-xs rounded-pill px-2.5 py-1 fw-semibold transition-all ${viewMode === '3d' ? 'btn-blood text-white shadow-xs' : 'btn-link text-muted text-decoration-none'}`}
          onClick={() => setViewMode('3d')}
          title="WebGL 3D Interactive Teardrop"
        >
          <i className="bi bi-heart-pulse me-1"></i> 3D WebGL
        </button>
      </div>

      {/* Soft Red Circular Background Disc */}
      <div 
        className="position-relative rounded-circle d-flex align-items-center justify-content-center"
        style={{
          width: '380px',
          height: '380px',
          maxWidth: '90vw',
          maxHeight: '90vw',
          backgroundColor: 'var(--warm-crimson-soft, #FDF0ED)',
          border: '1px solid var(--warm-crimson-border, rgba(186, 26, 26, 0.16))',
          boxShadow: '0 14px 40px -10px rgba(186, 26, 26, 0.08), inset 0 2px 10px rgba(255, 255, 255, 0.9)',
          overflow: 'visible'
        }}
      >
        {/* Subtle Ambient Radial Glow */}
        <div 
          className="position-absolute top-50 start-50 translate-middle pointer-events-none"
          style={{
            width: '260px',
            height: '260px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(230, 57, 70, 0.15) 0%, rgba(255, 245, 245, 0) 72%)',
            filter: 'blur(20px)',
            zIndex: 0
          }}
        />

        {/* Concentric Splash Ripple Rings (Emit on landing or click) */}
        {viewMode === 'vector' && (
          <div className="position-absolute start-50 translate-middle pointer-events-none" style={{ top: '64%', zIndex: 1 }}>
            <motion.div
              key={`ripple-1-${rippleKey}`}
              initial={{ scale: 0.1, opacity: 0.8 }}
              animate={{ scale: 2.1, opacity: 0 }}
              transition={{ delay: 0.82, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: '180px',
                height: '56px',
                borderRadius: '50%',
                border: '2px solid rgba(214, 40, 40, 0.45)',
                position: 'absolute',
                top: '-28px',
                left: '-90px'
              }}
            />
            <motion.div
              key={`ripple-2-${rippleKey}`}
              initial={{ scale: 0.1, opacity: 0.6 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{ delay: 0.95, duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: '180px',
                height: '56px',
                borderRadius: '50%',
                border: '1.5px solid rgba(230, 57, 70, 0.3)',
                position: 'absolute',
                top: '-28px',
                left: '-90px'
              }}
            />
            <motion.div
              key={`ripple-3-${rippleKey}`}
              initial={{ scale: 0.1, opacity: 0.4 }}
              animate={{ scale: 3.1, opacity: 0 }}
              transition={{ delay: 1.08, duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: '180px',
                height: '56px',
                borderRadius: '50%',
                border: '1px solid rgba(230, 57, 70, 0.2)',
                position: 'absolute',
                top: '-28px',
                left: '-90px'
              }}
            />
          </div>
        )}

        {/* Realistic Floor Shadow Beneath the Drop */}
        {viewMode === 'vector' && (
          <motion.div
            key={`shadow-${rippleKey}`}
            className="position-absolute start-50 translate-middle pointer-events-none"
            initial={{ scaleX: 0.3, scaleY: 0.3, opacity: 0.1 }}
            animate={
              hasLanded
                ? {
                    scaleX: [1, 0.85, 1],
                    scaleY: [1, 0.88, 1],
                    opacity: [0.32, 0.22, 0.32]
                  }
                : {
                    scaleX: 1,
                    scaleY: 1,
                    opacity: 0.35
                  }
            }
            transition={
              hasLanded
                ? {
                    duration: 3.6,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }
                : {
                    duration: 0.85,
                    ease: [0.22, 1, 0.36, 1]
                  }
            }
            style={{
              top: '64%',
              left: '50%',
              width: '120px',
              height: '32px',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse at center, rgba(180, 20, 20, 0.38) 0%, rgba(214, 40, 40, 0.12) 50%, rgba(255, 245, 245, 0) 80%)',
              zIndex: 2,
              filter: 'blur(3px)'
            }}
          />
        )}

        {/* Centerpiece: Vector Signature Falling Drop OR 3D WebGL */}
        {viewMode === 'vector' ? (
          <motion.div
            key={`drop-container-${rippleKey}`}
            className="position-relative d-flex align-items-center justify-content-center cursor-pointer"
            onClick={handleDropClick}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            initial={{ y: -160, opacity: 0, scale: 0.88 }}
            animate={
              hasLanded
                ? {
                    y: [-4, 6, -4],
                    scale: isHovered ? 1.06 : [1, 1.035, 0.99, 1.02, 1],
                    opacity: 1
                  }
                : {
                    y: [ -160, 0, -10, 0 ],
                    scaleY: [ 1.15, 0.88, 1.04, 1 ],
                    scaleX: [ 0.9, 1.12, 0.97, 1 ],
                    opacity: 1
                  }
            }
            transition={
              hasLanded
                ? {
                    y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
                    scale: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                : {
                    duration: 0.92,
                    times: [0, 0.72, 0.86, 1],
                    ease: 'easeOut'
                  }
            }
            style={{
              width: '160px',
              height: '210px',
              zIndex: 3,
              userSelect: 'none'
            }}
            title="Click blood drop to trigger pulse & splash!"
          >
            {/* The Precision Teardrop SVG */}
            <svg
              viewBox="0 0 100 135"
              width="100%"
              height="100%"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                filter: 'drop-shadow(0 8px 18px rgba(214, 40, 40, 0.32))',
                cursor: 'pointer'
              }}
            >
              <defs>
                {/* Lifeline Primary Blood Gradient */}
                <linearGradient id="lifelineHeroDropGrad" x1="25" y1="8" x2="80" y2="128" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#E63946" />
                  <stop offset="35%" stopColor="#D62828" />
                  <stop offset="75%" stopColor="#B71C1C" />
                  <stop offset="100%" stopColor="#7F1D1D" />
                </linearGradient>

                {/* Biological Core Warmth Radial */}
                <radialGradient id="heroDropCoreGlow" cx="48" cy="90" r="45" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FF6B6B" stopOpacity="0.65" />
                  <stop offset="60%" stopColor="#D62828" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#991B1B" stopOpacity="0" />
                </radialGradient>

                {/* Curved Specular Glint */}
                <linearGradient id="heroGlintGrad" x1="32" y1="20" x2="42" y2="80" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.05" />
                </linearGradient>
              </defs>

              {/* Realistic Teardrop Path */}
              <path
                d="M 50 6
                   C 50 6, 18 58, 8 82
                   C -2 106, 15 130, 50 130
                   C 85 130, 102 106, 92 82
                   C 82 58, 50 6, 50 6 Z"
                fill="url(#lifelineHeroDropGrad)"
              />

              {/* Inner Warmth Radial Core */}
              <ellipse cx="50" cy="92" rx="34" ry="28" fill="url(#heroDropCoreGlow)" />

              {/* Smooth Curvature Specular Glint Reflection */}
              <path
                d="M 44 24
                   C 36 42, 24 64, 21 82
                   C 19 92, 22 98, 25 96
                   C 28 94, 30 84, 33 74
                   C 38 58, 47 38, 46 28
                   C 45 23, 44 21, 44 24 Z"
                fill="url(#heroGlintGrad)"
              />

              {/* Micro Glint Sparkle */}
              <ellipse cx="70" cy="98" rx="6" ry="4" transform="rotate(-25 70 98)" fill="#FFFFFF" fillOpacity="0.45" />

              {/* Micro Droplet Crest Highlight */}
              <circle cx="50" cy="18" r="2.5" fill="#FFFFFF" fillOpacity="0.4" />
            </svg>

            {/* Heartbeat Pulse Overlay Indicator */}
            <div 
              className="position-absolute d-flex flex-column align-items-center justify-content-center text-white"
              style={{
                top: '56%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'none'
              }}
            >
              <i className="bi bi-heart-pulse-fill fs-4" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}></i>
              <span className="fw-bolder small mt-1 font-monospace" style={{ letterSpacing: '0.05em', textShadow: '0 1px 3px rgba(0,0,0,0.4)' }}>
                O-
              </span>
            </div>
          </motion.div>
        ) : (
          <div className="position-relative d-flex align-items-center justify-content-center" style={{ width: '280px', height: '280px', zIndex: 3 }}>
            <BloodDrop3D 
              size={240} 
              bloodGroup="O-" 
              interactive={true} 
              showParticles={true} 
            />
          </div>
        )}

        {/* Floating Healthcare Telemetry Badges (With Bootstrap Icons) */}
        
        {/* Badge 1: Top-Right (Live Blood Network) */}
        <motion.div
          className="position-absolute bg-white px-2.5 py-1.5 rounded-pill border shadow-sm d-flex align-items-center gap-1.5"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0, y: [-3, 3, -3] }}
          transition={{
            opacity: { delay: 0.6, duration: 0.4 },
            x: { delay: 0.6, duration: 0.4 },
            y: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
          }}
          style={{
            top: '20px',
            right: '-16px',
            zIndex: 4,
            fontSize: '11px',
            borderColor: 'var(--border-color, #EAEAEA)'
          }}
        >
          <span className="rounded-circle p-1 bg-danger-subtle text-danger d-inline-flex align-items-center justify-content-center" style={{ width: '20px', height: '20px' }}>
            <i className="bi bi-droplet-fill" style={{ fontSize: '10px' }}></i>
          </span>
          <strong className="text-dark">Live Blood Network</strong>
          <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill py-0.5 px-1.5" style={{ fontSize: '9px' }}>
            Active
          </span>
        </motion.div>

        {/* Badge 2: Bottom-Left (Emergency Response < 15 min) */}
        <motion.div
          className="position-absolute bg-white px-2.5 py-1.5 rounded-pill border shadow-sm d-flex align-items-center gap-1.5"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0, y: [3, -3, 3] }}
          transition={{
            opacity: { delay: 0.8, duration: 0.4 },
            x: { delay: 0.8, duration: 0.4 },
            y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
          }}
          style={{
            bottom: '36px',
            left: '-20px',
            zIndex: 4,
            fontSize: '11px',
            borderColor: 'var(--border-color, #EAEAEA)'
          }}
        >
          <span className="rounded-circle p-1 bg-danger-subtle text-danger d-inline-flex align-items-center justify-content-center" style={{ width: '20px', height: '20px' }}>
            <i className="bi bi-heart-pulse text-danger" style={{ fontSize: '10px' }}></i>
          </span>
          <span className="text-secondary">Dispatch:</span>
          <strong className="text-dark">&lt; 15 Mins</strong>
        </motion.div>

        {/* Badge 3: Bottom-Right (100% Verified Donors) */}
        <motion.div
          className="position-absolute bg-white px-2.5 py-1.5 rounded-pill border shadow-sm d-flex align-items-center gap-1.5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, y: [-2, 4, -2] }}
          transition={{
            opacity: { delay: 1.0, duration: 0.4 },
            y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
          }}
          style={{
            bottom: '12px',
            right: '-10px',
            zIndex: 4,
            fontSize: '11px',
            borderColor: 'var(--border-color, #EAEAEA)'
          }}
        >
          <span className="rounded-circle p-1 bg-success-subtle text-success d-inline-flex align-items-center justify-content-center" style={{ width: '20px', height: '20px' }}>
            <i className="bi bi-shield-check text-success" style={{ fontSize: '11px' }}></i>
          </span>
          <strong className="text-dark">100% Voluntary</strong>
        </motion.div>

        {/* Badge 4: Top-Left (250m GPS Privacy) */}
        <motion.div
          className="position-absolute bg-white px-2.5 py-1.5 rounded-pill border shadow-sm d-flex align-items-center gap-1.5"
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0, y: [2, -3, 2] }}
          transition={{
            opacity: { delay: 0.7, duration: 0.4 },
            x: { delay: 0.7, duration: 0.4 },
            y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
          }}
          style={{
            top: '32px',
            left: '-16px',
            zIndex: 4,
            fontSize: '11px',
            borderColor: 'var(--border-color, #EAEAEA)'
          }}
        >
          <span className="rounded-circle p-1 bg-primary-subtle text-primary d-inline-flex align-items-center justify-content-center" style={{ width: '20px', height: '20px' }}>
            <i className="bi bi-geo-alt" style={{ fontSize: '10px' }}></i>
          </span>
          <span className="text-secondary">GPS Perimeter:</span>
          <strong className="text-dark">Masked</strong>
        </motion.div>
      </div>

      {/* Grounded Live Status Banner */}
      <div 
        className="mt-3 p-2.5 px-3.5 bg-white rounded-3 border shadow-xs d-flex align-items-center justify-content-between gap-3 w-100"
        style={{
          maxWidth: '380px',
          borderColor: 'var(--border-color, #EAEAEA)',
          zIndex: 5
        }}
      >
        <div className="d-flex align-items-center gap-2 text-start">
          <span className="rounded-circle p-1.5 bg-danger-subtle text-danger d-inline-flex align-items-center justify-content-center">
            <i className="bi bi-person-heart text-danger fs-6"></i>
          </span>
          <div>
            <span className="fw-bold text-dark d-block small" style={{ lineHeight: '1.2' }}>
              Live Telemetry
            </span>
            <small className="text-muted" style={{ fontSize: '11px' }}>
              {activeDonorsCount > 0 
                ? `${activeDonorsCount} active donors ready in area`
                : 'Real-time hospital & donor network operational'}
            </small>
          </div>
        </div>
        <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-2 py-1 small flex-shrink-0">
          <i className="bi bi-droplet-half me-1"></i> Verified
        </span>
      </div>

    </div>
  );
};

export default FallingBloodDropHero;

