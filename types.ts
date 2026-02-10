export type GarmentCategory = "top" | "bottom" | "outerwear";

export type HoodStyle = "standard" | "oversized" | "visor" | "minimal";
export type ChestPocketStyle = "none" | "single" | "double";
export type SidePocketStyle = "none" | "slash" | "patch";
export type PlacketStyle = "none" | "buttons" | "zip";

export interface GarmentSpec {
  category: GarmentCategory;
  baseBody: {
    silhouette: "regular" | "oversized" | "cropped";
    length: "short" | "regular" | "long";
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
