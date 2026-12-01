import React, { useEffect, useRef, useState, useCallback } from 'react';
import './IntroAnimation.css';

const INTRO_VIDEO_SRC = '/Blood_droplet_forms_LIFELINE_text_dc0a0d9d_t0-6.mp4';
const EXIT_START_TIME_SEC = 5.35;
const EXIT_DURATION_MS = 750;
const SAFETY_TIMEOUT_MS = 10000;

/**
 * IntroAnimation
 * Full-screen cinematic intro playing the Blood_droplet_forms_LIFELINE_text_dc0a0d9d_t0-6.mp4 asset.
 * Smoothly transitions into the existing Lifeline homepage as the video's built-in
 * LIFELINE zoom completes, with no extra text overlay, no scrollbars, and a Skip Intro button.
 */
const IntroAnimation = ({ onExitStart, onComplete }) => {
  const videoRef = useRef(null);
  const completedRef = useRef(false);
  const exitStartedRef = useRef(false);
  const exitTimerRef = useRef(null);

  const [isExiting, setIsExiting] = useState(false);

  const triggerExit = useCallback(() => {
    if (exitStartedRef.current || completedRef.current) return;
    exitStartedRef.current = true;

    setIsExiting(true);
    onExitStart?.();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const delay = prefersReducedMotion ? 0 : EXIT_DURATION_MS;
    exitTimerRef.current = window.setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      onComplete?.();
    }, delay);
  }, [onExitStart, onComplete]);

  const handleSkipIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onExitStart?.();
    onComplete?.();
  }, [onExitStart, onComplete]);

  // Prevent horizontal & vertical scrollbars during intro, and clean up on unmount
  useEffect(() => {
    completedRef.current = false;
    exitStartedRef.current = false;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const safetyTimer = window.setTimeout(() => {
      triggerExit();
    }, SAFETY_TIMEOUT_MS);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleSkipIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.clearTimeout(safetyTimer);
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [triggerExit, handleSkipIntro]);

  // Start muted inline autoplay safely (ignoring React StrictMode AbortError)
  useEffect(() => {
    let isActive = true;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.muted = true;
    videoEl.playsInline = true;

    if (videoEl.paused) {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          if (!isActive || err?.name === 'AbortError') return;
          triggerExit();
        });
      }
    }

    return () => {
      isActive = false;
    };
  }, [triggerExit]);

  const handleTimeUpdate = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (!exitStartedRef.current && videoEl.currentTime >= EXIT_START_TIME_SEC) {
      triggerExit();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Lifeline cinematic intro"
      className={`lifeline-intro-overlay ${isExiting ? 'is-exiting' : ''}`}
    >
      <div className="lifeline-intro-backdrop" aria-hidden="true" />

      <div className="lifeline-intro-media">
        <video
          ref={videoRef}
          className="lifeline-intro-video"
          src={INTRO_VIDEO_SRC}
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onEnded={triggerExit}
          onError={triggerExit}
          aria-hidden="true"
        />

        <div className="lifeline-intro-vignette" aria-hidden="true" />
        <div className="lifeline-intro-watermark-mask" aria-hidden="true" />
      </div>

      <button
        type="button"
        className="lifeline-intro-skip-btn"
        onClick={handleSkipIntro}
        autoFocus
      >
        <span>Skip Intro</span>
        <i className="bi bi-arrow-right" aria-hidden="true"></i>
      </button>
    </div>
  );
};

export default IntroAnimation;
