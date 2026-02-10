
import React from 'react';
import { SVGModuleProps } from '../../types';

export const Collar: React.FC<SVGModuleProps> = ({ spec }) => {
  const { type } = spec.modules.collar;
  const centerX = 500;
  const topY = 260;
  const neckWidth = 100;

  let outerPath = "";
  let innerPath = "";
  
  if (type === 'crew' || type === 'ribbed') {
    const depth = type === 'ribbed' ? 95 : 75;
    const thickness = type === 'ribbed' ? 25 : 18;
    
    outerPath = `M ${centerX - neckWidth} ${topY} Q ${centerX} ${topY + depth} ${centerX + neckWidth} ${topY}`;
    innerPath = `M ${centerX - neckWidth} ${topY - 5} Q ${centerX} ${topY + depth - thickness} ${centerX + neckWidth} ${topY - 5}`;
    
    return (
      <g id="module-collar">
        {/* Main Ribbed Shape */}
        <path
          d={`${outerPath} L ${centerX + neckWidth} ${topY - 8} Q ${centerX} ${topY + depth - thickness - 5} ${centerX - neckWidth} ${topY - 8} Z`}
          fill={spec.color.primary}
          stroke={spec.color.stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Stitching Line */}
        <path
          d={`M ${centerX - neckWidth - 2} ${topY + 2} Q ${centerX} ${topY + depth + 8} ${centerX + neckWidth + 2} ${topY + 2}`}
          fill="none"
          stroke={spec.color.stroke}
          strokeWidth="1"
          strokeDasharray="2 1"
          strokeOpacity="0.4"
        />
        {/* Back of collar (inside) */}
        <path
           d={`M ${centerX - neckWidth} ${topY - 8} Q ${centerX} ${topY - 10} ${centerX + neckWidth} ${topY - 8}`}
           fill="none"
           stroke={spec.color.stroke}
           strokeWidth="1.5"
           strokeOpacity="0.3"
        />
      </g>
    );
  } else if (type === 'vneck') {
    return (
      <g id="module-collar">
        <path
          d={`M ${centerX - neckWidth} ${topY} L ${centerX} ${topY + 120} L ${centerX + neckWidth} ${topY} L ${centerX + neckWidth} ${topY - 10} L ${centerX} ${topY + 105} L ${centerX - neckWidth} ${topY - 10} Z`}
          fill={spec.color.primary}
          stroke={spec.color.stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  return null;
};
