export type RingPreset = "silver" | "gold" | "wax";

export const PRESET_META: Record<
  RingPreset,
  {
    colorHex: number;
    emissiveHex: number;
    emissiveIntensity: number;
    metalness: number;
    roughness: number;
    envMapIntensity: number;
    labelEn: string;
    labelEs: string;
    specEn: string;
    specEs: string;
    costCop: string;
    saleCop: string;
    marginPct: string;
  }
> = {
  silver: {
    colorHex: 0xe6ece9,
    emissiveHex: 0x000000,
    emissiveIntensity: 0,
    metalness: 1.0,
    roughness: 0.16,
    envMapIntensity: 1.55,
    labelEn: "Anillo Ballena · 925 Silver",
    labelEs: "Anillo Ballena · Plata 925",
    specEn: "anillo-ballena.stl · 5.8 g Silver 925 · Size 7",
    specEs: "anillo-ballena.stl · 5,8 g Plata 925 · Talla 7",
    costCop: "$78.000",
    saleCop: "$145.000",
    marginPct: "+46.2%",
  },
  gold: {
    colorHex: 0xf1c76e,
    emissiveHex: 0x000000,
    emissiveIntensity: 0,
    metalness: 1.0,
    roughness: 0.17,
    envMapIntensity: 1.6,
    labelEn: "Anillo Ballena · 18k Gold",
    labelEs: "Anillo Ballena · Oro 18k",
    specEn: "anillo-ballena.stl · 7.6 g 18k Gold · Size 7",
    specEs: "anillo-ballena.stl · 7,6 g Oro 18k · Talla 7",
    costCop: "$2.156.000",
    saleCop: "$3.780.000",
    marginPct: "+43.0%",
  },
  wax: {
    colorHex: 0x6ce39a,
    emissiveHex: 0x0d3b26,
    emissiveIntensity: 0.45,
    metalness: 0.12,
    roughness: 0.28,
    envMapIntensity: 1.2,
    labelEn: "Anillo Ballena · Casting Wax",
    labelEs: "Anillo Ballena · Cera de fundición",
    specEn: "460,800 tris · 27.1 × 8.6 × 26.2 mm CAD",
    specEs: "460.800 triángulos · 27,1 × 8,6 × 26,2 mm CAD",
    costCop: "$72.000",
    saleCop: "$145.000",
    marginPct: "+50.3%",
  },
};
