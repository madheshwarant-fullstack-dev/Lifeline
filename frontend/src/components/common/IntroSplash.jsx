import React, { useEffect, useRef, useState, useCallback } from 'react';
import './IntroSplash.css';

const INTRO_VIDEO_SRC = '/videos/lifeline-intro.mp4';
const FADE_DURATION_MS = 750;
const MAX_FALLBACK_TIMEOUT_MS = 9000;

const STATUS_STAGES = [
  { threshold: 0, text: 'Initializing Lifeline Transfusion Network...' },
  { threshold: 25, text: 'Calibrating Real-Time Emergency Donor Radar...' },
  { threshold: 55, text: 'Synchronizing Regional Hospital Blood Reserves...' },
  { threshold: 82, text: 'Verifying Compatibility & Safety Protocols...' },
  { threshold: 96, text: 'Every Drop Connects Us. Welcome to Lifeline.' },
];

const SPLASH_DROPLETS = [
  { angle: '0deg', dist: '260px', size: '13px' },
  { angle: '45deg', dist: '230px', size: '10px' },
  { angle: '90deg', dist: '280px', size: '14px' },
  { angle: '135deg', dist: '220px', size: '9px' },
  { angle: '180deg', dist: '250px', size: '12px' },
  { angle: '225deg', dist: '235px', size: '10px' },
  { angle: '270deg', dist: '275px', size: '14px' },
  { angle: '315deg', dist: '225px', size: '11px' },
];

/**
 * IntroSplash - Realistic Blood Drop Falling & Splash Loading Screen
 * Plays the user's authentic blood-drop falling and splash video
 * with interactive loading telemetry, animated progress bar, ECG pulse,
 * and cinematic transition into the Lifeline platform.
 */
const IntroSplash = ({ onExitStart, onComplete }) => {
  const videoRef = useRef(null);
  const completedRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState(STATUS_STAGES[0].text);
  const [isExiting, setIsExiting] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setProgress(100);
    setStatusText(STATUS_STAGES[STATUS_STAGES.length - 1].text);
    setIsExiting(true);
    onExitStart?.();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const delay = prefersReducedMotion ? 0 : FADE_DURATION_MS;
    window.setTimeout(() => {
      onComplete?.();
    }, delay);
  }, [onExitStart, onComplete]);

  // Lock body scroll while splash screen is mounted and support Escape key
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Max fallback safety timeout so user is never blocked
    const fallbackTimer = window.setTimeout(() => {
      finishIntro();
    }, MAX_FALLBACK_TIMEOUT_MS);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(fallbackTimer);
    };
  }, [finishIntro]);

  // Handle Autoplay & Video Setup
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Direct property assignment ensures mobile & desktop browser autoplay compliance
    video.muted = true;
    video.playsInline = true;
    video.playbackRate = 1.0;

    const startPlayback = () => {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            setVideoLoaded(true);
          })
          .catch((err) => {
            console.warn('Intro video autoplay prevented by browser policy:', err);
            // Run synthetic progress if autoplay is strictly blocked
            runSyntheticProgress();
          });
      }
    };

    if (video.readyState >= 2) {
      startPlayback();
    } else {
      video.addEventListener('loadeddata', startPlayback, { once: true });
    }
  }, []);

  // Synthetic progress fallback in case video is slow or blocked
  const runSyntheticProgress = () => {
    let current = 0;
    const interval = setInterval(() => {
      current += 4;
      if (current >= 100) {
        clearInterval(interval);
        finishIntro();
      } else {
        updateProgressState(current);
      }
    }, 120);
  };

  const updateProgressState = (pct) => {
    setProgress((prev) => Math.max(prev, Math.min(100, pct)));
    for (let i = STATUS_STAGES.length - 1; i >= 0; i--) {
      if (pct >= STATUS_STAGES[i].threshold) {
        setStatusText(STATUS_STAGES[i].text);
        break;
      }
    }
  };

  // Synchronize progress bar with video playback position
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;

    const currentSec = video.currentTime;
    const totalSec = video.duration;
    const pct = Math.min(100, Math.round((currentSec / totalSec) * 100));
    updateProgressState(pct);
  };

  const handleToggleMute = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Lifeline Loading Screen"
      className={`lifeline-intro-overlay ${isExiting ? 'is-exiting' : ''}`}
    >
      {/* Background ambient medical glows */}
      <div className="lifeline-intro-ambient-glow glow-top" aria-hidden="true" />
      <div className="lifeline-intro-ambient-glow glow-bottom" aria-hidden="true" />

      {/* Top Brand Header */}
      <header className="lifeline-intro-header">
        <div className="lifeline-intro-brand">
          <span className="lifeline-intro-logo-drop">
            <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
            </svg>
          </span>
          <span className="lifeline-intro-brand-title">LIFELINE</span>
          <span className="lifeline-intro-brand-pill">EMERGENCY NETWORK</span>
        </div>

        <div className="lifeline-intro-header-actions">
          <button
            type="button"
            className="lifeline-intro-icon-btn"
            onClick={handleToggleMute}
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
            aria-label={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {isMuted ? (
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="lifeline-intro-btn"
            onClick={finishIntro}
            title="Skip directly to platform"
          >
            <span>Skip Intro</span>
            <svg viewBox="0 0 16 16" fill="currentColor" width="12" height="12">
              <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
            </svg>
          </button>
        </div>
      </header>

      {/* Main Center Video Card Container */}
      <div className="lifeline-intro-stage">
        <div className="lifeline-intro-video-card">
          <video
            ref={videoRef}
            className="lifeline-intro-video"
            src={INTRO_VIDEO_SRC}
            autoPlay
            muted
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={finishIntro}
            onError={() => {
              console.warn('Video failed to stream, completing with synthetic timer.');
              runSyntheticProgress();
            }}
            aria-hidden="true"
          />
          <div className="lifeline-watermark-mask" aria-hidden="true" />

          {/* Vignette & cinematic overlay sheen */}
          <div className="lifeline-intro-card-sheen" aria-hidden="true" />
        </div>

        {/* End-of-video flash + blood splash burst */}
        <div className="lifeline-intro-flash" aria-hidden="true" />
        <div className="lifeline-intro-blood-ripple" aria-hidden="true" />
        <div className="lifeline-intro-splash-ring" aria-hidden="true" />
        <div className="lifeline-splash-droplets" aria-hidden="true">
          {SPLASH_DROPLETS.map((drop) => (
            <span
              key={drop.angle}
              className="lifeline-splash-droplet"
              style={{
                '--angle': drop.angle,
                '--dist': drop.dist,
                '--size': drop.size,
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom Loading Telemetry Card */}
      <footer className="lifeline-intro-footer">
        <div className="lifeline-loading-card">
          {/* Header Row: Status text + percentage counter */}
          <div className="lifeline-loading-row">
            <div className="lifeline-loading-status-wrap">
              <span className="lifeline-loading-pulse-dot" />
              <span className="lifeline-loading-status">{statusText}</span>
            </div>
            <span className="lifeline-loading-counter font-monospace">{progress}%</span>
          </div>

          {/* Glowing Animated Progress Bar */}
          <div className="lifeline-progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
            <div 
              className="lifeline-progress-fill" 
              style={{ width: `${progress}%` }} 
            />
          </div>

          {/* Subtext with ECG heartbeat animation */}
          <div className="lifeline-loading-subrow">
            <span className="lifeline-loading-caption">
              Blood Donation Management System • Real-Time GPS Matching
            </span>
            <div className="lifeline-ecg-wave" aria-hidden="true">
              <svg viewBox="0 0 100 20" width="80" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M0 10 L30 10 L35 4 L42 16 L48 2 L54 18 L58 10 L100 10" />
              </svg>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default IntroSplash;
