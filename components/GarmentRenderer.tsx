import React from 'react';
import { GarmentSpec } from '../types';
import { VIEWBOX } from '../constants';
import { BaseBody } from './svgModules/BaseBody';

interface Props {
  spec: GarmentSpec;
}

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
        {/* Only the base body SVG (garment layers hidden) */}
        <BaseBody spec={spec} />
      </svg>
    </div>
  );
};

export default GarmentRenderer;
