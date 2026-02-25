
import { GarmentSpec } from './types';

export const VIEWBOX = "0 0 1000 1200";

export const INITIAL_SPEC: GarmentSpec = {
  category: "top",
  baseBody: {
    silhouette: "regular",
    length: "regular",
    baseFit: "regular",
    neckline: "option1",
    sleeve: "option1",
  },
  modules: {
    sleeves: {
      type: "long",
    },
    collar: {
      type: "crew",
    },
    hood: {
      enabled: false,
      style: "standard",
    },
    cuffs: {
      enabled: true,
    },
    hem: {
      style: "ribbed",
    },
    pockets: {
      chest: "none",
      kangaroo: false,
      side: "none",
    },
    placket: "none",
  },
  color: {
    primary: "#3b82f6",
    stroke: "#1e293b",
  },
};

export const COLOR_PRESETS = [
  { label: "Blueprint Blue", value: "#3b82f6" },
  { label: "Technical Gray", value: "#64748b" },
  { label: "Caution Orange", value: "#f97316" },
  { label: "Deep Sea", value: "#0f172a" },
  { label: "Olive Drab", value: "#4d7c0f" },
  { label: "Ghost White", value: "#f8fafc" },
];
