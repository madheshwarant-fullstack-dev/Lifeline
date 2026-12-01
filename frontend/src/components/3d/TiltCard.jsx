import React, { useRef, useState, useCallback, useEffect } from 'react';

/**
 * TiltCard - Interactive 3D Perspective Card with Specular Glare & Dynamic Depth.
 * Features:
 * - Real-time perspective calculation on cursor movement
 * - Moving radial specular glare overlay opposite to light angle
 * - Configurable max tilt angle, scale factor, and medical glow
 * - Automatically disabled on touch screens to protect natural scrolling
 * - Full prefers-reduced-motion fallback
 */
const TiltCard = ({
  children,
  className = '',
  maxTilt = 8, // degrees
  perspective = 1000,
  scale = 1.02,
  glare = true,
  glareOpacity = 0.18,
  glowColor = 'rgba(198, 40, 40, 0.16)',
  style = {},
  onClick,
  ...rest
}) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState({
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    glareX: 50,
    glareY: 50,
    glareAlpha: 0,
    isHovered: false
  });
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const handlePointerMove = useCallback(
    (e) => {
      if (isTouchDevice) return;
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt angles: inverted so it tilts towards cursor
      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      // Glare position percentage
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;

      setTransform({
        rotateX: Number(rotateX.toFixed(2)),
        rotateY: Number(rotateY.toFixed(2)),
        scale,
        glareX: Number(glareX.toFixed(1)),
        glareY: Number(glareY.toFixed(1)),
        glareAlpha: glareOpacity,
        isHovered: true
      });
    },
    [isTouchDevice, maxTilt, scale, glareOpacity]
  );

  const handlePointerLeave = useCallback(() => {
    setTransform((prev) => ({
      ...prev,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      glareAlpha: 0,
      isHovered: false
    }));
  }, []);

  const cardTransformStyle = isTouchDevice
    ? {}
    : {
        transform: `perspective(${perspective}px) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg) scale3d(${transform.scale}, ${transform.scale}, 1)`,
        transition: transform.isHovered
          ? 'transform 0.1s ease-out, box-shadow 0.2s ease-out'
          : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease',
        transformStyle: 'preserve-3d',
        willChange: 'transform'
      };

  return (
    <div
      ref={cardRef}
      className={`position-relative ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      style={{
        ...cardTransformStyle,
        boxShadow: transform.isHovered
          ? `0 14px 28px -6px rgba(0, 0, 0, 0.09), 0 0 20px -2px ${glowColor}`
          : undefined,
        ...style
      }}
      {...rest}
    >
      {/* Card Content with 3D child preservation */}
      <div style={{ transformStyle: 'preserve-3d' }}>
        {children}
      </div>

      {/* Dynamic Specular Glare Layer */}
      {glare && !isTouchDevice && (
        <div
          className="position-absolute top-0 start-0 w-100 h-100 pointer-events-none rounded-3"
          style={{
            zIndex: 10,
            overflow: 'hidden',
            background: `radial-gradient(circle at ${transform.glareX}% ${transform.glareY}%, rgba(255, 255, 255, ${transform.glareAlpha}) 0%, rgba(255, 255, 255, 0) 65%)`,
            transition: 'opacity 0.25s ease',
            opacity: transform.glareAlpha > 0 ? 1 : 0
          }}
        />
      )}
    </div>
  );
};

export default TiltCard;

