
import React from 'react';
import { SVGModuleProps } from '../../types';

export const Body: React.FC<SVGModuleProps> = ({ spec }) => {
  const { silhouette, length } = spec.baseBody;
  
  const centerX = 500;
  const topY = 250;
  
  let width = 300;
  if (silhouette === 'oversized') width = 420;
  if (silhouette === 'cropped') width = 340;
  
  let height = 450;
  if (length === 'short') height = 350;
  if (length === 'long') height = 600;
  if (silhouette === 'cropped') height = 280;

  const left = centerX - width / 2;
  const right = centerX + width / 2;
  const bottom = topY + height;
  const shoulderWidth = 100; // Half of neck width

  // More organic path with curves
  const path = `
    M ${centerX - shoulderWidth} ${topY}
    C ${centerX - shoulderWidth - 50} ${topY + 5}, ${left + 20} ${topY + 30}, ${left} ${topY + 60}
    C ${left - 5} ${topY + 150}, ${left + 10} ${bottom - 100}, ${left} ${bottom}
    L ${right} ${bottom}
    C ${right + 10} ${bottom - 100}, ${right - 5} ${topY + 150}, ${right} ${topY + 60}
    C ${right - 20} ${topY + 30}, ${centerX + shoulderWidth + 50} ${topY + 5}, ${centerX + shoulderWidth} ${topY}
    Z
  `;

  return (
    <g id="module-body">
      <path
        d={path}
        fill={spec.color.primary}
        fillOpacity="0.1"
        stroke={spec.color.stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Side Seam shadows for realism */}
      <path 
        d={`M ${left + 2} ${topY + 80} Q ${left + 15} ${topY + height/2} ${left + 2} ${bottom - 20}`}
        fill="none"
        stroke={spec.color.stroke}
        strokeWidth="1"
        strokeOpacity="0.15"
      />
      <path 
        d={`M ${right - 2} ${topY + 80} Q ${right - 15} ${topY + height/2} ${right - 2} ${bottom - 20}`}
        fill="none"
        stroke={spec.color.stroke}
        strokeWidth="1"
        strokeOpacity="0.15"
      />
      {/* Ribbed Hem detail */}
      {spec.modules.hem.style === 'ribbed' && (
        <g opacity="0.4">
          <line x1={left} y1={bottom - 25} x2={right} y2={bottom - 25} stroke={spec.color.stroke} strokeWidth="1" strokeDasharray="2 2" />
          <path d={`M ${left} ${bottom} L ${right} ${bottom}`} stroke={spec.color.stroke} strokeWidth="4" strokeOpacity="0.2" />
        </g>
      )}
    </g>
  );
};
