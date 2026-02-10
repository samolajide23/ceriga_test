import React, { useMemo } from 'react';
import { SVGModuleProps } from '../../types';
import type { Point2 } from '../../types';

const LEFT_IDS = ['sleeves.left.neck', 'sleeves.left.shoulder', 'sleeves.left.cuffOuter', 'sleeves.left.cuffInner', 'sleeves.left.armpit'] as const;
const RIGHT_IDS = ['sleeves.right.neck', 'sleeves.right.shoulder', 'sleeves.right.cuffOuter', 'sleeves.right.cuffInner', 'sleeves.right.armpit'] as const;

function getDefaultSleevePoints(
  spec: SVGModuleProps['spec'],
  isLeft: boolean
): Point2[] {
  const { type } = spec.modules.sleeves;
  const { silhouette } = spec.baseBody;
  const centerX = 500;
  const topY = 250;
  let bodyWidth = 300;
  if (silhouette === 'oversized') bodyWidth = 420;
  if (silhouette === 'cropped') bodyWidth = 340;
  const dir = isLeft ? -1 : 1;
  const startPoint = { x: centerX + dir * (bodyWidth / 2), y: topY + (isLeft ? 60 : 30) };
  const neckPoint = { x: centerX + dir * 100, y: topY };
  const length = type === 'short' ? 160 : 420;
  const sleeveWidth = type === 'short' ? 140 : 110;
  const angle = 30 * (Math.PI / 180);
  const pCuffOuter = {
    x: startPoint.x + dir * Math.cos(angle) * length,
    y: startPoint.y + Math.sin(angle) * length,
  };
  const pCuffInner = {
    x: pCuffOuter.x - dir * Math.sin(angle) * sleeveWidth,
    y: pCuffOuter.y + Math.cos(angle) * sleeveWidth,
  };
  const pArmpit = { x: startPoint.x, y: startPoint.y + 100 };
  return [neckPoint, startPoint, pCuffOuter, pCuffInner, pArmpit];
}

export const Sleeves: React.FC<SVGModuleProps> = ({
  spec,
  designMode,
  getPoint,
  onPointDown,
}) => {
  const { type } = spec.modules.sleeves;
  if (type === 'none') return null;

  const leftDefaults = useMemo(() => getDefaultSleevePoints(spec, true), [spec]);
  const rightDefaults = useMemo(() => getDefaultSleevePoints(spec, false), [spec]);

  const leftPoints = useMemo(() => {
    if (!getPoint) return leftDefaults;
    return LEFT_IDS.map((id, i) => getPoint(id, leftDefaults[i]));
  }, [leftDefaults, getPoint]);

  const rightPoints = useMemo(() => {
    if (!getPoint) return rightDefaults;
    return RIGHT_IDS.map((id, i) => getPoint(id, rightDefaults[i]));
  }, [rightDefaults, getPoint]);

  const pathFromPoints = (pts: Point2[], dir: number) => {
    const [neck, shoulder, cuffO, cuffI, armpit] = pts;
    return `M ${neck.x} ${neck.y} C ${neck.x + dir * 50} ${neck.y + 5}, ${shoulder.x + dir * 20} ${shoulder.y - 20}, ${cuffO.x} ${cuffO.y} L ${cuffI.x} ${cuffI.y} C ${cuffI.x - dir * 40} ${cuffI.y - 40}, ${armpit.x + dir * 30} ${armpit.y + 20}, ${armpit.x} ${armpit.y} C ${armpit.x + dir * 10} ${armpit.y - 40}, ${shoulder.x + dir * 5} ${shoulder.y - 30}, ${neck.x} ${neck.y} Z`;
  };

  const leftPath = useMemo(() => pathFromPoints(leftPoints, -1), [leftPoints]);
  const rightPath = useMemo(() => pathFromPoints(rightPoints, 1), [rightPoints]);

  const renderSleeve = (points: Point2[], ids: readonly string[], isLeft: boolean) => (
    <g key={isLeft ? 'left' : 'right'}>
      <path
        d={isLeft ? leftPath : rightPath}
        fill={spec.color.primary}
        stroke={spec.color.stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d={`M ${points[2].x} ${points[2].y} L ${points[3].x} ${points[3].y}`}
        stroke={spec.color.stroke}
        strokeWidth="1.5"
        strokeOpacity="0.3"
      />
      {spec.modules.cuffs.enabled && type === 'long' && (
        <path
          d={`M ${points[2].x} ${points[2].y} L ${points[3].x} ${points[3].y}`}
          stroke={spec.color.stroke}
          strokeWidth="8"
          strokeOpacity="0.2"
        />
      )}
      {designMode &&
        points.map((p, i) => (
          <circle
            key={ids[i]}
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
              onPointDown?.(ids[i]);
            }}
          />
        ))}
    </g>
  );

  return (
    <g id="module-sleeves">
      {renderSleeve(leftPoints, [...LEFT_IDS], true)}
      {renderSleeve(rightPoints, [...RIGHT_IDS], false)}
    </g>
  );
};
