import React, { useMemo } from 'react';
import { SVGModuleProps } from '../../types';
import type { Point2 } from '../../types';

const COLLAR_CREW_IDS = ['collar.left', 'collar.bottom', 'collar.right', 'collar.topLeft', 'collar.topRight'] as const;
const COLLAR_VNECK_IDS = ['collar.vneck.left', 'collar.vneck.point', 'collar.vneck.right'] as const;

function getDefaultCrewPoints(spec: SVGModuleProps['spec']): Point2[] {
  const centerX = 500;
  const topY = 260;
  const neckWidth = 100;
  const depth = spec.modules.collar.type === 'ribbed' ? 95 : 75;
  const thickness = spec.modules.collar.type === 'ribbed' ? 25 : 18;
  return [
    { x: centerX - neckWidth, y: topY },
    { x: centerX, y: topY + depth },
    { x: centerX + neckWidth, y: topY },
    { x: centerX - neckWidth, y: topY - 8 },
    { x: centerX + neckWidth, y: topY - 8 },
  ];
}

function getDefaultVneckPoints(): Point2[] {
  const centerX = 500;
  const topY = 260;
  const neckWidth = 100;
  return [
    { x: centerX - neckWidth, y: topY },
    { x: centerX, y: topY + 120 },
    { x: centerX + neckWidth, y: topY },
  ];
}

export const Collar: React.FC<SVGModuleProps> = ({ spec, designMode, getPoint, onPointDown }) => {
  const { type } = spec.modules.collar;
  const centerX = 500;
  const topY = 260;
  const neckWidth = 100;

  if (type === 'crew' || type === 'ribbed') {
    const depth = type === 'ribbed' ? 95 : 75;
    const thickness = type === 'ribbed' ? 25 : 18;
    const defaultCrew = useMemo(() => getDefaultCrewPoints(spec), [spec]);
    const pts = useMemo(() => {
      if (!getPoint) return defaultCrew;
      return COLLAR_CREW_IDS.map((id, i) => getPoint(id, defaultCrew[i]));
    }, [defaultCrew, getPoint]);
    const [left, bottom, right, topLeft, topRight] = pts;
    const outerPath = `M ${left.x} ${left.y} Q ${bottom.x} ${bottom.y} ${right.x} ${right.y}`;
    const innerPath = `L ${topRight.x} ${topRight.y} Q ${centerX} ${topY + depth - thickness - 5} ${topLeft.x} ${topLeft.y} Z`;
    const pathD = `${outerPath} ${innerPath}`;

    return (
      <g id="module-collar">
        <path
          d={pathD}
          fill={spec.color.primary}
          stroke={spec.color.stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d={`M ${left.x - 2} ${left.y + 2} Q ${centerX} ${topY + depth + 8} ${right.x + 2} ${right.y + 2}`}
          fill="none"
          stroke={spec.color.stroke}
          strokeWidth="1"
          strokeDasharray="2 1"
          strokeOpacity="0.4"
        />
        <path
          d={`M ${left.x} ${left.y - 8} Q ${centerX} ${topY - 10} ${right.x} ${right.y - 8}`}
          fill="none"
          stroke={spec.color.stroke}
          strokeWidth="1.5"
          strokeOpacity="0.3"
        />
        {designMode &&
          pts.map((p, i) => (
            <circle
              key={COLLAR_CREW_IDS[i]}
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
                onPointDown?.(COLLAR_CREW_IDS[i]);
              }}
            />
          ))}
      </g>
    );
  }

  if (type === 'vneck') {
    const defaultV = useMemo(() => getDefaultVneckPoints(), []);
    const pts = useMemo(() => {
      if (!getPoint) return defaultV;
      return COLLAR_VNECK_IDS.map((id, i) => getPoint(id, defaultV[i]));
    }, [defaultV, getPoint]);
    const [left, vPoint, right] = pts;
    const pathD = `M ${left.x} ${left.y} L ${vPoint.x} ${vPoint.y} L ${right.x} ${right.y} L ${right.x} ${right.y - 10} L ${vPoint.x} ${vPoint.y - 15} L ${left.x} ${left.y - 10} Z`;

    return (
      <g id="module-collar">
        <path
          d={pathD}
          fill={spec.color.primary}
          stroke={spec.color.stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {designMode &&
          pts.map((p, i) => (
            <circle
              key={COLLAR_VNECK_IDS[i]}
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
                onPointDown?.(COLLAR_VNECK_IDS[i]);
              }}
            />
          ))}
      </g>
    );
  }

  return null;
};
