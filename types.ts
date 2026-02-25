export type GarmentCategory = "top" | "bottom" | "outerwear";

export type HoodStyle = "standard" | "oversized" | "visor" | "minimal";
export type ChestPocketStyle = "none" | "single" | "double";
export type SidePocketStyle = "none" | "slash" | "patch";
export type PlacketStyle = "none" | "buttons" | "zip";

export type BaseFit = "regular" | "slim" | "cropped";
export type BaseNeckline = "option1" | "option2";
export type BaseSleeve = "option1" | "option2" | "option3" | "option4";

export interface GarmentSpec {
  category: GarmentCategory;
  baseBody: {
    silhouette: "regular" | "oversized" | "cropped";
    length: "short" | "regular" | "long";
    /** Base figure (mannequin) fit: regular, slim, or cropped torso */
    baseFit: BaseFit;
    /** Base neckline style */
    neckline: BaseNeckline;
    /** Base sleeve style (4 options from SVGs) */
    sleeve: BaseSleeve;
  };
  modules: {
    sleeves: {
      type: "none" | "short" | "long";
    };
    collar: {
      type: "crew" | "vneck" | "ribbed";
    };
    hood: {
      enabled: boolean;
      style: HoodStyle;
    };
    cuffs: {
      enabled: boolean;
    };
    hem: {
      style: "straight" | "ribbed";
    };
    pockets: {
      chest: ChestPocketStyle;
      kangaroo: boolean;
      side: SidePocketStyle;
    };
    placket: PlacketStyle;
  };
  color: {
    primary: string;
    stroke: string;
  };
}

export interface SVGModuleProps {
  spec: GarmentSpec;
}
