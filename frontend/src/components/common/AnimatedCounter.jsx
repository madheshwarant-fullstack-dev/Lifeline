import React, { useState, useEffect, useRef } from 'react';

/**
 * AnimatedCounter - Lightweight 60fps number counting animation
 * Uses requestAnimationFrame with cubic ease-out, zero heavy dependencies.
 * Respects prefers-reduced-motion for accessibility.
 */
const AnimatedCounter = ({
  value = 0,
  duration = 1200,
  suffix = '',
  prefix = '',
  decimals = 0,
  className = ''
}) => {
  const numericTarget = typeof value === 'number' ? value : parseFloat(String(value).replace(/[^0-9.-]/g, '')) || 0;
  const [displayValue, setDisplayValue] = useState(0);
  const startValRef = useRef(0);
  const animFrameRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayValue(numericTarget);
      return;
    }

    const startValue = startValRef.current;
    const targetValue = numericTarget;
    startTimeRef.current = null;

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = Math.min((timestamp - startTimeRef.current) / duration, 1);
      
      // Cubic ease-out: 1 - (1 - t)^3
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (targetValue - startValue) * easeOut;

      setDisplayValue(current);

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayValue(targetValue);
        startValRef.current = targetValue;
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [numericTarget, duration]);

  const formatted = decimals > 0 
    ? displayValue.toFixed(decimals) 
    : Math.round(displayValue).toLocaleString();

  return (
    <span className={`animated-counter ${className}`.trim()}>
      {prefix}{formatted}{suffix}
    </span>
  );
};

export default AnimatedCounter;

