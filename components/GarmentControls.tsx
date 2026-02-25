import React from 'react';
import { GarmentSpec } from '../types';

interface Props {
  spec: GarmentSpec;
  onChange: (newSpec: GarmentSpec) => void;
}

const Section = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="mb-8 last:mb-0">
    <h3 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-200 pb-1">
      {title}
    </h3>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

const ControlGroup = ({ label, children }: { label: string; children?: React.ReactNode }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-medium text-slate-600 font-mono">{label}</label>
    {children}
  </div>
);

const GarmentControls: React.FC<Props> = ({ spec, onChange }) => {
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
      <Section title="Base Parameters">
        <ControlGroup label="Base Fit">
          <div className="grid grid-cols-3 gap-2">
            {['regular', 'slim', 'cropped'].map((f) => (
              <button
                key={f}
                onClick={() => updateSpec('baseBody.baseFit', f)}
                className={`px-3 py-2 text-[10px] font-mono rounded border transition-all ${
                  (spec.baseBody.baseFit ?? 'regular') === f
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>
        </ControlGroup>

        <ControlGroup label="Base Neckline">
          <div className="grid grid-cols-2 gap-2">
            {[
              { value: 'option1', label: 'Option 1' },
              { value: 'option2', label: 'Option 2' },
            ].map(({ value, label }) => (
              <button
                key={value}
                onClick={() => updateSpec('baseBody.neckline', value)}
                className={`px-3 py-2 text-[10px] font-mono rounded border transition-all ${
                  (spec.baseBody.neckline ?? 'option1') === value
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </ControlGroup>

        <ControlGroup label="Base Sleeve">
          <div className="grid grid-cols-2 gap-2">
            {[
              { value: 'option1', label: 'Option 1' },
              { value: 'option2', label: 'Option 2' },
              { value: 'option3', label: 'Option 3' },
              { value: 'option4', label: 'Option 4' },
            ].map(({ value, label }) => (
              <button
                key={value}
                onClick={() => updateSpec('baseBody.sleeve', value)}
                className={`px-3 py-2 text-[10px] font-mono rounded border transition-all ${
                  (spec.baseBody.sleeve ?? 'option1') === value
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </ControlGroup>
      </Section>
    </div>
  );
};

export default GarmentControls;
