import React, { useMemo } from 'react';
import { SVGModuleProps } from '../../types';
import type { HoodStyle } from '../../types';
import type { Point2 } from '../../types';

const HOOD_STANDARD_IDS = ['hood.left', 'hood.topLeft', 'hood.topCenter', 'hood.topRight', 'hood.right', 'hood.rightNeck', 'hood.leftNeck'] as const;

function getDefaultHoodStandardPoints(): Point2[] {
  const centerX = 500;
  const topY = 240;
  return [
    { x: centerX - 120, y: topY },
    { x: centerX - 150, y: topY - 250 },
    { x: centerX, y: topY - 250 },
    { x: centerX + 150, y: topY - 250 },
    { x: centerX + 120, y: topY },
    { x: centerX + 80, y: topY },
    { x: centerX - 80, y: topY },
  ];
}

export const Hood: React.FC<SVGModuleProps> = ({ spec, designMode, getPoint, onPointDown }) => {
  if (!spec.modules.hood.enabled) return null;

  const style: HoodStyle = spec.modules.hood.style;
  const centerX = 500;
  const topY = 240;

  const defaultHoodPoints = useMemo(() => getDefaultHoodStandardPoints(), []);
  const hoodPoints = useMemo(() => {
    if (!getPoint || style !== 'standard') return defaultHoodPoints;
    return HOOD_STANDARD_IDS.map((id, i) => getPoint(id, defaultHoodPoints[i]));
  }, [defaultHoodPoints, getPoint, style]);

  const sharedNeckCurve = (width: number) =>
    `C ${centerX + width} ${topY - 80}, ${centerX + width * 0.6} ${topY - 180}, ${centerX} ${topY - 180} C ${centerX - width * 0.6} ${topY - 180}, ${centerX - width} ${topY - 80}, ${centerX - width} ${topY}`;

  if (style === 'standard') {
    const usePoints = designMode && getPoint;
    const d = usePoints
      ? (() => {
          const [p0, p1, p2, p3, p4, p5, p6] = hoodPoints;
          const q = (a: Point2, b: Point2) => `Q ${(a.x + b.x) / 2} ${(a.y + b.y) / 2} ${b.x} ${b.y}`;
          return `M ${p0.x} ${p0.y} ${q(p0, p1)} ${q(p1, p2)} ${q(p2, p3)} ${q(p3, p4)} L ${p5.x} ${p5.y} ${q(p5, p6)} L ${p6.x} ${p6.y} Z`;
        })()
      : `M ${centerX - 120} ${topY} C ${centerX - 250} ${topY - 100}, ${centerX - 150} ${topY - 250}, ${centerX} ${topY - 250} C ${centerX + 150} ${topY - 250}, ${centerX + 250} ${topY - 100}, ${centerX + 120} ${topY} L ${centerX + 80} ${topY} ${sharedNeckCurve(80)} Z`;
    return (
      <g id="module-hood">
        <path
          d={d}
          fill={spec.color.primary}
          stroke={spec.color.stroke}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {!designMode && (
          <path
            d={`M ${centerX - 50} ${topY - 180} Q ${centerX} ${topY - 160} ${centerX + 50} ${topY - 180}`}
            fill="none"
            stroke={spec.color.stroke}
            strokeWidth="1"
            strokeOpacity="0.5"
          />
        )}
        {designMode &&
          hoodPoints.map((p, i) => (
            <circle
              key={HOOD_STANDARD_IDS[i]}
              cx={p.x}
              cy={p.y}
              r={8}
              fill="white"
              stroke={spec.color.stroke}
              strokeWidth="2"
              className="cursor-grab active:cursor-grabbing"
              style={{ pointerEvents: 'all' }}
              onMouseDown={(e) => {
                e.stopPropagation();
                onPointDown?.(HOOD_STANDARD_IDS[i]);
              }}
            />
          ))}
      </g>
    );
  }

  if (style === 'oversized') {
    const d = `
      M ${centerX - 160} ${topY + 10}
      C ${centerX - 320} ${topY - 120}, ${centerX - 200} ${topY - 320}, ${centerX} ${topY - 320}
      C ${centerX + 200} ${topY - 320}, ${centerX + 320} ${topY - 120}, ${centerX + 160} ${topY + 10}
      L ${centerX + 100} ${topY}
      ${sharedNeckCurve(100)}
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
      ${sharedNeckCurve(85)}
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
      ${sharedNeckCurve(70)}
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
