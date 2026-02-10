import React, { useMemo } from 'react';
import { SVGModuleProps } from '../../types';
import type { Point2 } from '../../types';

const BODY_POINT_IDS = [
  'body.leftNeck',
  'body.leftArmhole',
  'body.leftWaist',
  'body.leftHem',
  'body.rightHem',
  'body.rightWaist',
  'body.rightArmhole',
  'body.rightNeck',
] as const;

function getDefaultBodyPoints(spec: SVGModuleProps['spec']): Point2[] {
  const { silhouette, length } = spec.baseBody;
  const centerX = 500;
  const topY = 250;
  let width = 300;
  if (silhouette === 'oversized') width = 420;
  if (silhouette === 'cropped') width = 340;
  let height = 450;
  if (length === 'short') height = 350;
  if (length === 'long') height = 600;
  if (silhouette === 'cropped') height = 280;
  const left = centerX - width / 2;
  const right = centerX + width / 2;
  const bottom = topY + height;
  const shoulderWidth = 100;
  return [
    { x: centerX - shoulderWidth, y: topY },
    { x: left + 20, y: topY + 55 },
    { x: left + 5, y: topY + height * 0.4 },
    { x: left, y: bottom },
    { x: right, y: bottom },
    { x: right - 5, y: topY + height * 0.4 },
    { x: right - 20, y: topY + 55 },
    { x: centerX + shoulderWidth, y: topY },
  ];
}

export const Body: React.FC<SVGModuleProps> = ({
  spec,
  designMode,
  controlOverrides,
  getPoint,
  onPointDown,
}) => {
  const { silhouette, length } = spec.baseBody;
  const centerX = 500;
  const topY = 250;
  let width = 300;
  if (silhouette === 'oversized') width = 420;
  if (silhouette === 'cropped') width = 340;
  let height = 450;
  if (length === 'short') height = 350;
  if (length === 'long') height = 600;
  if (silhouette === 'cropped') height = 280;
  const left = centerX - width / 2;
  const right = centerX + width / 2;
  const bottom = topY + height;

  const defaultPoints = useMemo(() => getDefaultBodyPoints(spec), [spec]);
  const points = useMemo(() => {
    if (!getPoint) return defaultPoints;
    return BODY_POINT_IDS.map((id, i) => getPoint(id, defaultPoints[i]));
  }, [defaultPoints, getPoint]);

  const path = useMemo(() => {
    const [p0, p1, p2, p3, p4, p5, p6, p7] = points;
    return `M ${p0.x} ${p0.y} C ${p0.x - 50} ${p0.y + 5}, ${p1.x - 30} ${p1.y - 25}, ${p1.x} ${p1.y} C ${p1.x - 5} ${p1.y + 90}, ${p2.x + 10} ${p2.y + 50}, ${p2.x} ${p2.y} C ${p2.x} ${p2.y + 120}, ${p3.x + 10} ${p3.y - 100}, ${p3.x} ${p3.y} L ${p4.x} ${p4.y} C ${p4.x - 10} ${p4.y - 100}, ${p5.x - 10} ${p5.y + 50}, ${p5.x} ${p5.y} C ${p5.x + 5} ${p5.y - 90}, ${p6.x + 30} ${p6.y - 25}, ${p6.x} ${p6.y} C ${p6.x + 20} ${p6.y + 30}, ${p7.x + 50} ${p7.y + 5}, ${p7.x} ${p7.y} Z`;
  }, [points]);

  return (
    <g id="module-body">
      <path
        d={path}
        fill={spec.color.primary}
        fillOpacity="0.1"
        stroke={spec.color.stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {!designMode && (
        <>
          <path
            d={`M ${left + 2} ${topY + 80} Q ${left + 15} ${topY + height / 2} ${left + 2} ${bottom - 20}`}
            fill="none"
            stroke={spec.color.stroke}
            strokeWidth="1"
            strokeOpacity="0.15"
          />
          <path
            d={`M ${right - 2} ${topY + 80} Q ${right - 15} ${topY + height / 2} ${right - 2} ${bottom - 20}`}
            fill="none"
            stroke={spec.color.stroke}
            strokeWidth="1"
            strokeOpacity="0.15"
          />
          {spec.modules.hem.style === 'ribbed' && (
            <g opacity="0.4">
              <line x1={left} y1={bottom - 25} x2={right} y2={bottom - 25} stroke={spec.color.stroke} strokeWidth="1" strokeDasharray="2 2" />
              <path d={`M ${left} ${bottom} L ${right} ${bottom}`} stroke={spec.color.stroke} strokeWidth="4" strokeOpacity="0.2" />
            </g>
          )}
        </>
      )}
      {designMode &&
        points.map((p, i) => (
          <circle
            key={BODY_POINT_IDS[i]}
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
              onPointDown?.(BODY_POINT_IDS[i]);
            }}
          />
        ))}
    </g>
  );
};
