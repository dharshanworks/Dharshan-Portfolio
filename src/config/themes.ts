export type ThemeId = "solar";

export type ThemeMeta = {
  id: ThemeId;
  name: string;
  mode: "light";
  swatch: string;
  surface: string;
  description: string;
  three: {
    accent: number;
    accentSoft: number;
    accentDeep: number;
    porcelain: number;
    steel: number;
    ink: number;
    packetHead: number;
    packetTail: number;
    shadow: string;
    hemiSky: string;
    hemiGround: string;
    dirAccent: string;
  };
};

export const defaultThemeId: ThemeId = "solar";

export const themes: ThemeMeta[] = [
  {
    id: "solar",
    name: "Solar",
    mode: "light",
    swatch: "#b45309",
    surface: "#fdfaf3",
    description: "Warm editorial ivory surface with burnt amber accents.",
    three: {
      accent: 0xd97706,
      accentSoft: 0xfcd34d,
      accentDeep: 0x92400e,
      porcelain: 0xfffcf5,
      steel: 0xbcae99,
      ink: 0x3b2c1d,
      packetHead: 0xd97706,
      packetTail: 0xfde68a,
      shadow: "#78491b",
      hemiSky: "#fef3c7",
      hemiGround: "#b89f80",
      dirAccent: "#fde68a",
    },
  },
];

export function getThemeMeta(id?: string | null): ThemeMeta {
  void id;
  return themes[0];
}
