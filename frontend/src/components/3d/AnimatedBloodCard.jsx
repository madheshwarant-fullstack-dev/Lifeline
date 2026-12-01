import React from 'react';
import TiltCard from './TiltCard';
import StatusBadge from '../common/StatusBadge';
import UrgencyBadge from '../common/UrgencyBadge';
import { BsDropletFill, BsGeoAltFill, BsHospital, BsHeartPulseFill } from 'react-icons/bs';

/**
 * AnimatedBloodCard - 3D Perspective Card tailored for Blood Requests & Donor Profiles.
 * Incorporates 3D depth, status illumination, and reactive hover physics.
 */
const AnimatedBloodCard = ({
  bloodGroup = 'O+',
  title = '',
  subtitle = '',
  hospital = '',
  location = '',
  urgency = 'NORMAL',
  status = 'OPEN',
  unitsRequired = 1,
  actionButton,
  onClick,
  className = '',
  isEmergency = false
}) => {
  return (
    <TiltCard
      maxTilt={6}
      scale={1.018}
      glowColor={isEmergency ? 'rgba(220, 38, 38, 0.35)' : 'rgba(198, 40, 40, 0.14)'}
      className={`bc-card p-4 bg-white h-100 d-flex flex-column border rounded-3 ${isEmergency ? 'border-2 border-danger' : ''} ${className}`}
      onClick={onClick}
    >
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div className="d-flex align-items-center gap-2.5">
          <span 
            className="blood-badge-pill flex-shrink-0 shadow-xs" 
            style={{ 
              width: '46px', 
              height: '46px', 
              fontSize: '1.15rem',
              transform: 'translateZ(20px)'
            }}
          >
            {bloodGroup}
          </span>
          <div>
            <h5 className="fw-bold text-dark mb-0 text-truncate" style={{ maxWidth: '200px' }}>
              {title}
            </h5>
            {subtitle && (
              <small className="text-muted d-block">{subtitle}</small>
            )}
          </div>
        </div>

        <div className="d-flex flex-column align-items-end gap-1" style={{ transform: 'translateZ(15px)' }}>
          <UrgencyBadge urgency={urgency} />
          <StatusBadge status={status} />
        </div>
      </div>

      {hospital && (
        <div className="small text-secondary mb-1.5 d-flex align-items-center gap-1.5">
          <BsHospital className="text-secondary flex-shrink-0" />
          <strong className="text-dark text-truncate">{hospital}</strong>
        </div>
      )}

      {location && (
        <div className="small text-secondary mb-2 d-flex align-items-center gap-1.5">
          <BsGeoAltFill className="text-danger flex-shrink-0" />
          <span>{location}</span>
        </div>
      )}

      {unitsRequired > 0 && (
        <div className="small text-muted mb-3 d-flex align-items-center gap-1">
          <BsDropletFill className="text-danger" />
          <span>Required: <strong>{unitsRequired} unit(s)</strong></span>
        </div>
      )}

      {actionButton && (
        <div className="mt-auto pt-3 border-top" style={{ transform: 'translateZ(12px)' }}>
          {actionButton}
        </div>
      )}
    </TiltCard>
  );
};

export default AnimatedBloodCard;

