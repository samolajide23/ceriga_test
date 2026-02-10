import React from 'react';
import { SVGModuleProps } from '../../types';
import type { HoodStyle } from '../../types';

export const Hood: React.FC<SVGModuleProps> = ({ spec }) => {
  if (!spec.modules.hood.enabled) return null;

  const style: HoodStyle = spec.modules.hood.style;
  const centerX = 500;
  const topY = 240;

  // Shared inner neck curve
  const neckCurve = (width: number) =>
    `C ${centerX + width} ${topY - 80}, ${centerX + width * 0.6} ${topY - 180}, ${centerX} ${topY - 180} C ${centerX - width * 0.6} ${topY - 180}, ${centerX - width} ${topY - 80}, ${centerX - width} ${topY}`;

  if (style === 'standard') {
    const d = `
      M ${centerX - 120} ${topY}
      C ${centerX - 250} ${topY - 100}, ${centerX - 150} ${topY - 250}, ${centerX} ${topY - 250}
      C ${centerX + 150} ${topY - 250}, ${centerX + 250} ${topY - 100}, ${centerX + 120} ${topY}
      L ${centerX + 80} ${topY}
      ${neckCurve(80)}
      Z
    `;
    return (
      <g id="module-hood">
        <path
          d={d}
          fill={spec.color.primary}
          stroke={spec.color.stroke}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d={`M ${centerX - 50} ${topY - 180} Q ${centerX} ${topY - 160} ${centerX + 50} ${topY - 180}`}
          fill="none"
          stroke={spec.color.stroke}
          strokeWidth="1"
          strokeOpacity="0.5"
        />
      </g>
    );
  }

  if (style === 'oversized') {
    const d = `
      M ${centerX - 160} ${topY + 10}
      C ${centerX - 320} ${topY - 120}, ${centerX - 200} ${topY - 320}, ${centerX} ${topY - 320}
      C ${centerX + 200} ${topY - 320}, ${centerX + 320} ${topY - 120}, ${centerX + 160} ${topY + 10}
      L ${centerX + 100} ${topY}
      ${neckCurve(100)}
      Z
    `;
    return (
      <g id="module-hood">
        <path
          d={d}
          fill={spec.color.primary}
          stroke={spec.color.stroke}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d={`M ${centerX - 70} ${topY - 220} Q ${centerX} ${topY - 195} ${centerX + 70} ${topY - 220}`}
          fill="none"
          stroke={spec.color.stroke}
          strokeWidth="1"
          strokeOpacity="0.5"
        />
        <path
          d={`M ${centerX - 40} ${topY - 280} Q ${centerX} ${topY - 260} ${centerX + 40} ${topY - 280}`}
          fill="none"
          stroke={spec.color.stroke}
          strokeWidth="0.8"
          strokeOpacity="0.35"
        />
      </g>
    );
  }

  if (style === 'visor') {
    const d = `
      M ${centerX - 130} ${topY}
      C ${centerX - 220} ${topY - 80}, ${centerX - 120} ${topY - 200}, ${centerX} ${topY - 200}
      C ${centerX + 120} ${topY - 200}, ${centerX + 220} ${topY - 80}, ${centerX + 130} ${topY}
      L ${centerX + 85} ${topY}
      ${neckCurve(85)}
      Z
    `;
    const visorY = topY - 195;
    const visorPath = `M ${centerX - 110} ${visorY} L ${centerX - 90} ${visorY - 25} L ${centerX + 90} ${visorY - 25} L ${centerX + 110} ${visorY} Z`;
    return (
      <g id="module-hood">
        <path
          d={d}
          fill={spec.color.primary}
          stroke={spec.color.stroke}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d={visorPath}
          fill={spec.color.primary}
          stroke={spec.color.stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d={`M ${centerX - 50} ${topY - 180} Q ${centerX} ${topY - 165} ${centerX + 50} ${topY - 180}`}
          fill="none"
          stroke={spec.color.stroke}
          strokeWidth="1"
          strokeOpacity="0.5"
        />
      </g>
    );
  }

  if (style === 'minimal') {
    const d = `
      M ${centerX - 100} ${topY}
      C ${centerX - 180} ${topY - 70}, ${centerX - 100} ${topY - 190}, ${centerX} ${topY - 190}
      C ${centerX + 100} ${topY - 190}, ${centerX + 180} ${topY - 70}, ${centerX + 100} ${topY}
      L ${centerX + 70} ${topY}
      ${neckCurve(70)}
      Z
    `;
    return (
      <g id="module-hood">
        <path
          d={d}
          fill={spec.color.primary}
          stroke={spec.color.stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d={`M ${centerX - 40} ${topY - 170} Q ${centerX} ${topY - 158} ${centerX + 40} ${topY - 170}`}
          fill="none"
          stroke={spec.color.stroke}
          strokeWidth="0.8"
          strokeOpacity="0.4"
        />
      </g>
    );
  }

  return null;
};
