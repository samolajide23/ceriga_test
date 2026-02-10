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

export interface Point2 {
  x: number;
  y: number;
}

/** Overrides for draggable control points: pointId -> { x, y } in SVG viewBox coords */
export type ControlPointOverrides = Record<string, Point2>;

export interface SVGModuleProps {
  spec: GarmentSpec;
  /** When true, show draggable handles and use controlOverrides for point positions */
  designMode?: boolean;
  controlOverrides?: ControlPointOverrides;
  /** Resolve point: use override if present, else default. */
  getPoint?: (pointId: string, defaultPos: Point2) => Point2;
  /** Called when user starts dragging a handle (pointId). Parent starts drag and uses onPointMove. */
  onPointDown?: (pointId: string) => void;
}
