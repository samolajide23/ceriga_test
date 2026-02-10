import React from 'react';
import { SVGModuleProps } from '../../types';

function getBodyDimensions(spec: SVGModuleProps['spec']) {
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
  return { centerX, topY, left, right, bottom, width, height };
}

export const Pockets: React.FC<SVGModuleProps> = ({ spec }) => {
  const { chest, kangaroo, side } = spec.modules.pockets;
  const hasChest = chest === 'single' || chest === 'double';
  const hasKangaroo = kangaroo;
  const hasSide = side === 'slash' || side === 'patch';
  if (!hasChest && !hasKangaroo && !hasSide) return null;

  const dims = getBodyDimensions(spec);
  const { centerX, topY, left, right, bottom, width, height } = dims;
  const stroke = spec.color.stroke;
  const fill = spec.color.primary;

  return (
    <g id="module-pockets">
      {/* Chest pocket(s) — above waist, left side or both */}
      {hasChest && (() => {
        const pocketW = 52;
        const pocketH = 65;
        const baseY = topY + 200;
        const pockets: { x: number }[] =
          chest === 'double'
            ? [{ x: centerX - width / 4 - pocketW / 2 }, { x: centerX + width / 4 - pocketW / 2 }]
            : [{ x: centerX - pocketW / 2 }];
        return pockets.map(({ x }, i) => (
          <g key={`chest-${i}`}>
            <rect
              x={x}
              y={baseY}
              width={pocketW}
              height={pocketH}
              rx={4}
              fill={fill}
              stroke={stroke}
              strokeWidth="1.8"
              strokeOpacity="0.7"
            />
            <path
              d={`M ${x + 8} ${baseY + pocketH - 12} L ${x + pocketW - 8} ${baseY + pocketH - 12}`}
              fill="none"
              stroke={stroke}
              strokeWidth="1"
              strokeDasharray="3 2"
              strokeOpacity="0.4"
            />
          </g>
        ));
      })()}

      {/* Kangaroo pocket — large curved pouch across front */}
      {hasKangaroo && (() => {
        const pouchTop = topY + height * 0.35;
        const pouchBottom = bottom - 50;
        const pouchW = width * 0.55;
        const leftX = centerX - pouchW / 2;
        const rightX = centerX + pouchW / 2;
        const curveY = (pouchTop + pouchBottom) / 2;
        const d = `
          M ${leftX} ${pouchTop + 20}
          Q ${leftX - 15} ${curveY} ${leftX} ${pouchBottom - 15}
          L ${rightX} ${pouchBottom - 15}
          Q ${rightX + 15} ${curveY} ${rightX} ${pouchTop + 20}
          Q ${centerX} ${pouchTop - 5} ${leftX} ${pouchTop + 20}
          Z
        `;
        return (
          <g>
            <path
              d={d}
              fill={fill}
              stroke={stroke}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d={`M ${leftX + 25} ${curveY} Q ${centerX} ${curveY + 20} ${rightX - 25} ${curveY}`}
              fill="none"
              stroke={stroke}
              strokeWidth="1"
              strokeDasharray="4 3"
              strokeOpacity="0.35"
            />
          </g>
        );
      })()}

      {/* Side pockets — slash or patch, left and right */}
      {hasSide && (() => {
        const slashTop = topY + height * 0.5;
        const slashLen = 90;
        const angle = 0.15;
        const dy = slashLen * Math.sin(angle);
        const dx = slashLen * Math.cos(angle);
        if (side === 'slash') {
          return (
            <>
              <path
                d={`M ${left + 25} ${slashTop} l ${dx} ${dy}`}
                fill="none"
                stroke={stroke}
                strokeWidth="1.5"
                strokeOpacity="0.5"
              />
              <path
                d={`M ${right - 25} ${slashTop} l ${-dx} ${dy}`}
                fill="none"
                stroke={stroke}
                strokeWidth="1.5"
                strokeOpacity="0.5"
              />
            </>
          );
        }
        const patchW = 28;
        const patchH = 75;
        const patchY = slashTop - 15;
        return (
          <>
            <rect
              x={left + 18}
              y={patchY}
              width={patchW}
              height={patchH}
              rx={2}
              fill={fill}
              stroke={stroke}
              strokeWidth="1.2"
              strokeOpacity="0.5"
            />
            <rect
              x={right - 18 - patchW}
              y={patchY}
              width={patchW}
              height={patchH}
              rx={2}
              fill={fill}
              stroke={stroke}
              strokeWidth="1.2"
              strokeOpacity="0.5"
            />
          </>
        );
      })()}
    </g>
  );
};
