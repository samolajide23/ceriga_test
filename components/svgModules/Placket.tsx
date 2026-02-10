import React from 'react';
import { SVGModuleProps } from '../../types';

function getBodyDimensions(spec: SVGModuleProps['spec']) {
  const { silhouette, length } = spec.baseBody;
  const centerX = 500;
  const topY = 250;
  let height = 450;
  if (length === 'short') height = 350;
  if (length === 'long') height = 600;
  if (silhouette === 'cropped') height = 280;
  const bottom = topY + height;
  return { centerX, topY, bottom };
}

export const Placket: React.FC<SVGModuleProps> = ({ spec }) => {
  if (spec.modules.placket === 'none') return null;

  const { centerX, topY, bottom } = getBodyDimensions(spec);
  const stroke = spec.color.stroke;
  const placketWidth = 14;
  const left = centerX - placketWidth / 2;
  const right = centerX + placketWidth / 2;
  const startY = topY + 90;
  const endY = bottom - 30;

  const centerLine = `M ${centerX} ${startY} L ${centerX} ${endY}`;

  if (spec.modules.placket === 'zip') {
    const teeth = 18;
    const step = (endY - startY) / teeth;
    const teethPath = Array.from({ length: teeth }, (_, i) => {
      const y = startY + step * (i + 0.5);
      const w = 4;
      return `M ${centerX - w} ${y} l ${w * 2} 0`;
    }).join(' ');
    return (
      <g id="module-placket">
        <path d={centerLine} fill="none" stroke={stroke} strokeWidth="1.5" strokeOpacity="0.4" />
        <path
          d={centerLine}
          fill="none"
          stroke={stroke}
          strokeWidth={placketWidth}
          strokeOpacity="0.08"
          strokeLinecap="butt"
        />
        <g stroke={stroke} strokeWidth="1.2" strokeOpacity="0.5">
          {Array.from({ length: teeth }, (_, i) => {
            const y = startY + step * (i + 0.5);
            return (
              <line key={i} x1={centerX - 2} y1={y} x2={centerX + 2} y2={y} />
            );
          })}
        </g>
        <circle cx={centerX} cy={startY + 25} r={6} fill="none" stroke={stroke} strokeWidth="1.5" strokeOpacity="0.6" />
      </g>
    );
  }

  if (spec.modules.placket === 'buttons') {
    const buttonCount = 6;
    const step = (endY - startY) / (buttonCount + 1);
    return (
      <g id="module-placket">
        <rect
          x={left}
          y={startY}
          width={placketWidth}
          height={endY - startY}
          fill={spec.color.primary}
          stroke={stroke}
          strokeWidth="1"
          strokeOpacity="0.2"
        />
        <path d={centerLine} fill="none" stroke={stroke} strokeWidth="0.8" strokeOpacity="0.35" strokeDasharray="2 4" />
        {Array.from({ length: buttonCount }, (_, i) => {
          const y = startY + step * (i + 1);
          return (
            <g key={i}>
              <circle cx={centerX} cy={y} r={5} fill={spec.color.primary} fillOpacity="0.25" stroke={stroke} strokeWidth="1.2" />
              <circle cx={centerX} cy={y} r={2} fill="none" stroke={stroke} strokeWidth="0.8" strokeOpacity="0.5" />
            </g>
          );
        })}
      </g>
    );
  }

  return null;
};
