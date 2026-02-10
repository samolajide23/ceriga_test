
import React from 'react';
import { GarmentSpec } from '../types';
import { VIEWBOX } from '../constants';
import { Body } from './svgModules/Body';
import { Sleeves } from './svgModules/Sleeves';
import { Collar } from './svgModules/Collar';
import { Hood } from './svgModules/Hood';
import { Pockets } from './svgModules/Pockets';
import { Placket } from './svgModules/Placket';

interface Props {
  spec: GarmentSpec;
}

/**
 * Technical component to render shoulder seam details.
 * Adjusted to follow the sloped shoulder profile of the new body.
 */
const ShoulderDetails: React.FC<Props> = ({ spec }) => {
  const centerX = 500;
  const topY = 250;
  let width = 300;
  if (spec.baseBody.silhouette === 'oversized') width = 420;
  if (spec.baseBody.silhouette === 'cropped') width = 340;
  
  const leftShoulderPoint = centerX - width / 2;
  const rightShoulderPoint = centerX + width / 2;
  const neckWidth = 100;

  return (
    <g id="module-shoulder-details">
      {/* Left Shoulder Seam/Stitch */}
      <path 
        d={`M ${centerX - neckWidth} ${topY} Q ${centerX - neckWidth - 60} ${topY + 10} ${leftShoulderPoint} ${topY + 60}`}
        fill="none"
        stroke={spec.color.stroke} 
        strokeWidth="1.5" 
        strokeDasharray="4 2"
        strokeOpacity="0.35"
      />
      {/* Right Shoulder Seam/Stitch */}
      <path 
        d={`M ${centerX + neckWidth} ${topY} Q ${centerX + neckWidth + 60} ${topY + 10} ${rightShoulderPoint} ${topY + 60}`}
        fill="none"
        stroke={spec.color.stroke} 
        strokeWidth="1.5" 
        strokeDasharray="4 2"
        strokeOpacity="0.35"
      />
    </g>
  );
};

const GarmentRenderer: React.FC<Props> = ({ spec }) => {
  return (
    <div className="relative w-full h-full bg-white border border-slate-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
      {/* Technical Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(#cbd5e1 0.8px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />
      <div className="absolute inset-0 pointer-events-none opacity-10" style={{
        backgroundImage: 'linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)',
        backgroundSize: '200px 200px'
      }} />

      {/* Measurement Indicators */}
      <div className="absolute top-4 left-4 text-[10px] font-mono text-slate-400 select-none">
        VIEWBOX: {VIEWBOX}<br/>
        LAYER_MODE: COMPOSITE_VECTOR<br/>
        SCALE: 1:10
      </div>

      <svg
        viewBox={VIEWBOX}
        className="max-h-full max-w-full drop-shadow-sm transition-all duration-300 ease-in-out"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
            <filter id="blueprint-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
        </defs>

        {/* Modular Layering Stack: Hood > Body > Shoulders > Sleeves > Pockets > Placket > Collar */}
        <g filter="url(#blueprint-glow)">
            <Hood spec={spec} />
            <Body spec={spec} />
            <ShoulderDetails spec={spec} />
            <Sleeves spec={spec} />
            <Pockets spec={spec} />
            <Placket spec={spec} />
            <Collar spec={spec} />
        </g>
        
        {/* Vertical Axis Ref */}
        <line x1="500" y1="50" x2="500" y2="1150" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="10 10" />
      </svg>
    </div>
  );
};

export default GarmentRenderer;
