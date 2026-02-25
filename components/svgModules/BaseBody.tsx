import React from 'react';
import { SVGModuleProps } from '../../types';

/**
 * Base body shape from external SVG (public/base-body.svg).
 * Fit options: regular (default), slim (narrower), cropped (shorter torso).
 * Neckline option1/2: public/neckline-option1.svg, neckline-option2.svg.
 * Sleeve option1–4: public/sleeve-option1.svg … sleeve-option4.svg.
 */
export const BaseBody: React.FC<SVGModuleProps> = ({ spec }) => {
  const baseFit = spec.baseBody.baseFit ?? 'regular';
  const neckline = spec.baseBody.neckline ?? 'option1';
  const sleeve = spec.baseBody.sleeve ?? 'option1';

  // Smaller silhouette: scale down and center in viewBox (500, 600)
  const scale = 0.55;
  const centerX = 500;
  const centerY = -110;
  const baseTransform = `translate(${centerX}, ${centerY}) scale(${scale}) translate(${-centerX}, ${-centerY})`;

  // Fit-specific: slim = narrower, cropped = shorter
  const getFitTransform = () => {
    switch (baseFit) {
      case 'slim':
        return 'scale(0.8, 1) translate(100, 0)';
      case 'cropped':
        return 'scale(1, 0.55)';
      default:
        return undefined;
    }
  };

  return (
    <g id="base-body" transform={baseTransform}>
      <g transform={getFitTransform()}>
        <image
          href="/base-body.svg"
          x={0}
          y={0}
          width={1000}
          height={1200}
          preserveAspectRatio="xMidYMid meet"
          opacity={0.35}
        />
        {neckline === 'option1' && (
          <image
            href="/neckline-option1.svg"
            x={0}
            y={0}
            width={1000}
            height={1200}
            preserveAspectRatio="xMidYMid meet"
            opacity={0.5}
          />
        )}
        {neckline === 'option2' && (
          <image
            href="/neckline-option2.svg"
            x={0}
            y={0}
            width={1000}
            height={1200}
            preserveAspectRatio="xMidYMid meet"
            opacity={0.5}
          />
        )}
        {['option1', 'option2', 'option3', 'option4'].includes(sleeve) && (
          <image
            href={`/sleeve-${sleeve}.svg`}
            x={0}
            y={0}
            width={1000}
            height={1200}
            preserveAspectRatio="xMidYMid meet"
            opacity={0.5}
          />
        )}
      </g>
    </g>
  );
};
