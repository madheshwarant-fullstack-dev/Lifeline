import React, { useEffect, useRef, useState } from 'react';

/**
 * ScrollReveal - Lightweight Intersection Observer wrapper
 * Smoothly reveals content when entering the viewport.
 * Runs only once per element to conserve CPU resources.
 * Respects prefers-reduced-motion.
 */
const ScrollReveal = ({
  children,
  className = '',
  animation = 'fade-up', // 'fade-up' | 'fade-in' | 'scale-up'
  delay = 0,
  threshold = 0.12,
  as: Component = 'div',
  ...rest
}) => {
  const domRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check reduced motion preference
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (domRef.current) {
            observer.unobserve(domRef.current);
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold]);

  const animationClass = isVisible ? 'is-revealed' : '';
  const delayStyle = delay > 0 ? { transitionDelay: `${delay}ms` } : {};

  return (
    <Component
      ref={domRef}
      className={`reveal-on-scroll reveal-${animation} ${animationClass} ${className}`.trim()}
      style={delayStyle}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default ScrollReveal;

