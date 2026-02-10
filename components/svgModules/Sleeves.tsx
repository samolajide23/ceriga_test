
import React from 'react';
import { SVGModuleProps } from '../../types';

export const Sleeves: React.FC<SVGModuleProps> = ({ spec }) => {
  const { type } = spec.modules.sleeves;
  const { silhouette } = spec.baseBody;

  if (type === 'none') return null;

  const centerX = 500;
  const topY = 250;
  
  let bodyWidth = 300;
  if (silhouette === 'oversized') bodyWidth = 420;
  if (silhouette === 'cropped') bodyWidth = 340;

  const leftShoulderPoint = { x: centerX - bodyWidth / 2, y: topY + 60 };
  const rightShoulderPoint = { x: centerX + bodyWidth / 2, y: topY + 30 };
  const shoulderJoinOffset = 100;

  const renderSleeve = (isLeft: boolean) => {
    const dir = isLeft ? -1 : 1;
    const startPoint = isLeft ? leftShoulderPoint : rightShoulderPoint;
    const neckPoint = { x: centerX + (dir * shoulderJoinOffset), y: topY };
    
    // Sleeve dimensions
    const length = type === 'short' ? 160 : 420;
    const sleeveWidth = type === 'short' ? 140 : 110;
    const angle = 30 * (Math.PI / 180);

    // Calculate cuff edge
    const pCuffOuter = { 
      x: startPoint.x + (dir * Math.cos(angle) * length), 
      y: startPoint.y + (Math.sin(angle) * length) 
    };
    const pCuffInner = {
      x: pCuffOuter.x - (dir * Math.sin(angle) * sleeveWidth),
      y: pCuffOuter.y + (Math.cos(angle) * sleeveWidth)
    };
    
    // Armhole join point (lower)
    const pArmpit = { x: startPoint.x, y: startPoint.y + 100 };

    // Path construction
    const d = `
      M ${neckPoint.x} ${neckPoint.y}
      C ${neckPoint.x + dir * 50} ${neckPoint.y + 5}, ${startPoint.x + dir * 20} ${startPoint.y - 20}, ${pCuffOuter.x} ${pCuffOuter.y}
      L ${pCuffInner.x} ${pCuffInner.y}
      C ${pCuffInner.x - dir * 40} ${pCuffInner.y - 40}, ${pArmpit.x + dir * 30} ${pArmpit.y + 20}, ${pArmpit.x} ${pArmpit.y}
      C ${pArmpit.x + dir * 10} ${pArmpit.y - 40}, ${startPoint.x + dir * 5} ${startPoint.y - 30}, ${neckPoint.x} ${neckPoint.y}
      Z
    `;

    return (
        <g key={isLeft ? 'left' : 'right'}>
            <path
                d={d}
                fill={spec.color.primary}
                stroke={spec.color.stroke}
                strokeWidth="2.5"
                strokeLinejoin="round"
            />
            {/* Hem line for sleeve */}
            <path
                d={`M ${pCuffOuter.x} ${pCuffOuter.y} L ${pCuffInner.x} ${pCuffInner.y}`}
                stroke={spec.color.stroke}
                strokeWidth="1.5"
                strokeOpacity="0.3"
            />
            {/* Cuffs for long sleeves */}
            {spec.modules.cuffs.enabled && type === 'long' && (
                <path
                    d={`M ${pCuffOuter.x} ${pCuffOuter.y} L ${pCuffInner.x} ${pCuffInner.y}`}
                    stroke={spec.color.stroke}
                    strokeWidth="8"
                    strokeOpacity="0.2"
                />
            )}
        </g>
    );
  };

  return (
    <g id="module-sleeves">
      {renderSleeve(true)}
      {renderSleeve(false)}
    </g>
  );
};
