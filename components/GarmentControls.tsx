
import React from 'react';
import { GarmentSpec, GarmentCategory } from '../types';
import { COLOR_PRESETS } from '../constants';

interface Props {
  spec: GarmentSpec;
  onChange: (newSpec: GarmentSpec) => void;
  designMode?: boolean;
  onDesignModeToggle?: () => void;
  onResetPoints?: () => void;
  hasPointOverrides?: boolean;
}

// Fixed: Moved outside and made children optional to resolve TS error: 
// Property 'children' is missing in type but required in type
const Section = ({ title, children }: { title: string, children?: React.ReactNode }) => (
  <div className="mb-8 last:mb-0">
    <h3 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-200 pb-1">
      {title}
    </h3>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

// Fixed: Moved outside and made children optional to resolve TS error: 
// Property 'children' is missing in type but required in type
const ControlGroup = ({ label, children }: { label: string, children?: React.ReactNode }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-medium text-slate-600 font-mono">{label}</label>
    {children}
  </div>
);

// Helper component moved outside of render for performance
const Select = ({ value, options, onChange }: { value: string, options: string[], onChange: (val: string) => void }) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="bg-white border border-slate-200 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 font-mono cursor-pointer hover:bg-slate-50 transition-colors"
  >
    {options.map(opt => (
      <option key={opt} value={opt}>
        {opt.toUpperCase()}
      </option>
    ))}
  </select>
);

// Helper component moved outside of render for performance
const Toggle = ({ enabled, onChange }: { enabled: boolean, onChange: (val: boolean) => void }) => (
  <button
    onClick={() => onChange(!enabled)}
    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${enabled ? 'bg-blue-600' : 'bg-slate-300'}`}
  >
    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
  </button>
);

const GarmentControls: React.FC<Props> = ({
  spec,
  onChange,
  designMode = false,
  onDesignModeToggle,
  onResetPoints,
  hasPointOverrides = false,
}) => {
  const updateSpec = (path: string, value: any) => {
    const newSpec = JSON.parse(JSON.stringify(spec));
    const parts = path.split('.');
    let current = newSpec;
    for (let i = 0; i < parts.length - 1; i++) {
      current = current[parts[i]];
    }
    current[parts[parts.length - 1]] = value;
    onChange(newSpec);
  };

  return (
    <div className="h-full overflow-y-auto pr-2 custom-scrollbar">
      <Section title="Design">
        <ControlGroup label="Drag points (design mode)">
          <div className="flex items-center gap-3">
            <Toggle
              enabled={designMode}
              onChange={() => onDesignModeToggle?.()}
            />
            <span className="text-xs text-slate-500 font-mono">
              {designMode ? 'ON — drag handles on garment' : 'OFF'}
            </span>
          </div>
        </ControlGroup>
        {hasPointOverrides && (
          <button
            type="button"
            onClick={onResetPoints}
            className="w-full text-xs font-mono py-2 rounded border border-amber-300 text-amber-700 bg-amber-50 hover:bg-amber-100 transition-colors"
          >
            Reset all point overrides
          </button>
        )}
      </Section>

      <Section title="Base Parameters">
        <ControlGroup label="Silhouette">
          <div className="grid grid-cols-3 gap-2">
            {['regular', 'oversized', 'cropped'].map((s) => (
              <button
                key={s}
                onClick={() => updateSpec('baseBody.silhouette', s)}
                className={`px-3 py-2 text-[10px] font-mono rounded border transition-all ${
                  spec.baseBody.silhouette === s 
                    ? 'bg-slate-800 text-white border-slate-800' 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                {s.toUpperCase()}
              </button>
            ))}
          </div>
        </ControlGroup>
        
        <ControlGroup label="Body Length">
          <Select 
            value={spec.baseBody.length} 
            options={['short', 'regular', 'long']} 
            onChange={(v) => updateSpec('baseBody.length', v)} 
          />
        </ControlGroup>
      </Section>

      <Section title="Component Modules">
        <ControlGroup label="Sleeve Architecture">
          <Select 
            value={spec.modules.sleeves.type} 
            options={['none', 'short', 'long']} 
            onChange={(v) => updateSpec('modules.sleeves.type', v)} 
          />
        </ControlGroup>

        <ControlGroup label="Collar System">
          <Select 
            value={spec.modules.collar.type} 
            options={['crew', 'vneck', 'ribbed']} 
            onChange={(v) => updateSpec('modules.collar.type', v)} 
          />
        </ControlGroup>

        <div className="grid grid-cols-2 gap-4">
          <ControlGroup label="Hood Add-on">
            <Toggle 
                enabled={spec.modules.hood.enabled} 
                onChange={(v) => updateSpec('modules.hood.enabled', v)} 
            />
          </ControlGroup>
          <ControlGroup label="Wrist Cuffs">
            <Toggle 
                enabled={spec.modules.cuffs.enabled} 
                onChange={(v) => updateSpec('modules.cuffs.enabled', v)} 
            />
          </ControlGroup>
        </div>

        {spec.modules.hood.enabled && (
          <ControlGroup label="Hood Style">
            <Select 
              value={spec.modules.hood.style} 
              options={['standard', 'oversized', 'visor', 'minimal']} 
              onChange={(v) => updateSpec('modules.hood.style', v)} 
            />
          </ControlGroup>
        )}

        <ControlGroup label="Chest Pockets">
          <Select 
            value={spec.modules.pockets.chest} 
            options={['none', 'single', 'double']} 
            onChange={(v) => updateSpec('modules.pockets.chest', v)} 
          />
        </ControlGroup>

        <ControlGroup label="Kangaroo Pocket">
          <Toggle 
            enabled={spec.modules.pockets.kangaroo} 
            onChange={(v) => updateSpec('modules.pockets.kangaroo', v)} 
          />
        </ControlGroup>

        <ControlGroup label="Side Pockets">
          <Select 
            value={spec.modules.pockets.side} 
            options={['none', 'slash', 'patch']} 
            onChange={(v) => updateSpec('modules.pockets.side', v)} 
          />
        </ControlGroup>

        <ControlGroup label="Placket">
          <Select 
            value={spec.modules.placket} 
            options={['none', 'buttons', 'zip']} 
            onChange={(v) => updateSpec('modules.placket', v)} 
          />
        </ControlGroup>

        <ControlGroup label="Hem Finish">
          <Select 
            value={spec.modules.hem.style} 
            options={['straight', 'ribbed']} 
            onChange={(v) => updateSpec('modules.hem.style', v)} 
          />
        </ControlGroup>
      </Section>

      <Section title="Material & Aesthetics">
        <ControlGroup label="Primary Finish">
          <div className="grid grid-cols-3 gap-2">
            {COLOR_PRESETS.map((p) => (
              <button
                key={p.value}
                onClick={() => updateSpec('color.primary', p.value)}
                className={`flex flex-col items-center gap-1 group`}
              >
                <div 
                  className={`w-full h-8 rounded border-2 transition-transform group-hover:scale-105 ${spec.color.primary === p.value ? 'border-slate-800' : 'border-transparent'}`}
                  style={{ backgroundColor: p.value }}
                />
                <span className="text-[9px] font-mono text-slate-500">{p.label.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </ControlGroup>
      </Section>

      <div className="mt-8 pt-8 border-t border-slate-200">
        <button 
          onClick={() => console.log('EXPORT_SPEC', spec)}
          className="w-full bg-slate-900 text-white font-mono text-xs py-3 rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          EXPORT SPECIFICATION
        </button>
      </div>
    </div>
  );
};

export default GarmentControls;
