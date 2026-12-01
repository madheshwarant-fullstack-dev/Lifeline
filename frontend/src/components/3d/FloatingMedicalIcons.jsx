import React from 'react';
import { 
  BsHeartPulseFill, 
  BsDropletFill, 
  BsShieldCheck, 
  BsHospital, 
  BsPlusLg 
} from 'react-icons/bs';

/**
 * FloatingMedicalIcons - Decorative 3D-styled floating healthcare elements.
 * Adds visual depth, medical identity, and organic ambient motion to sections
 * without performance overhead.
 */
const FloatingMedicalIcons = ({ 
  density = 'normal', // 'compact' | 'normal' | 'rich'
  className = '',
  style = {} 
}) => {
  const iconList = [
    {
      id: 'cross-1',
      icon: <BsPlusLg size={22} className="text-danger" />,
      top: '10%',
      left: '4%',
      delay: '0s',
      duration: '4.8s',
      size: 46,
      bg: 'rgba(254, 242, 242, 0.92)',
      border: 'rgba(254, 202, 202, 0.65)'
    },
    {
      id: 'pulse-1',
      icon: <BsHeartPulseFill size={20} className="text-danger" />,
      top: '68%',
      left: '8%',
      delay: '1.2s',
      duration: '5.2s',
      size: 48,
      bg: 'rgba(255, 255, 255, 0.94)',
      border: 'rgba(239, 68, 68, 0.25)'
    },
    {
      id: 'drop-1',
      icon: <BsDropletFill size={20} style={{ color: '#C62828' }} />,
      top: '18%',
      right: '6%',
      delay: '0.6s',
      duration: '4.4s',
      size: 44,
      bg: 'rgba(254, 242, 242, 0.95)',
      border: 'rgba(220, 38, 38, 0.3)'
    },
    {
      id: 'shield-1',
      icon: <BsShieldCheck size={20} className="text-success" />,
      top: '72%',
      right: '5%',
      delay: '1.8s',
      duration: '5.6s',
      size: 46,
      bg: 'rgba(240, 253, 244, 0.92)',
      border: 'rgba(187, 247, 208, 0.7)'
    }
  ];

  const visibleIcons = density === 'compact' ? iconList.slice(0, 2) : iconList;

  return (
    <div
      className={`position-absolute top-0 start-0 w-100 h-100 pointer-events-none overflow-hidden ${className}`}
      style={{ zIndex: 0, ...style }}
      aria-hidden="true"
    >
      {visibleIcons.map((item) => (
        <div
          key={item.id}
          className="position-absolute d-none d-md-flex align-items-center justify-content-center rounded-circle shadow-sm"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            width: item.size,
            height: item.size,
            backgroundColor: item.bg,
            border: `1px solid ${item.border}`,
            animation: `float3D ${item.duration} ease-in-out infinite ${item.delay}`,
            backdropFilter: 'blur(6px)',
            boxShadow: '0 8px 20px -4px rgba(0, 0, 0, 0.08), 0 0 14px rgba(229, 57, 53, 0.08)',
            transform: 'perspective(600px) rotateX(8deg) rotateY(-6deg)',
            willChange: 'transform'
          }}
        >
          {item.icon}
        </div>
      ))}
    </div>
  );
};

export default FloatingMedicalIcons;

