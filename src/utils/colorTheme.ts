export interface ThemePreset {
  id: string;
  name: string;
  hex: string;
  tag: string;
  colors: readonly [string, string, string, string, string, string];
}

// Core Cherry Cola Palette from uploaded reference image + selective dark scientific variants
export const CHERRY_COLA_PALETTE = {
  void: '#2B010B',
  cola: '#540012',
  crimson: '#8F001A',
  blood: '#D4193C',
  coral: '#FF6B7A',
  blush: '#FFE7EA',
  aqua: '#38E8D8',
  violet: '#C084FC',
} as const;

export const BACKGROUND_PRESETS: ThemePreset[] = [
  {
    id: 'cherry-cola-void',
    name: 'Cherry Cola Deep',
    hex: '#2B010B',
    tag: 'Default Palette',
    colors: ['#2B010B', '#540012', '#8F001A', '#D4193C', '#FF6B7A', '#FFE7EA'],
  },
  {
    id: 'glacier-blue',
    name: 'Glacier Blue',
    hex: '#0A1F44',
    tag: 'Cool & clear',
    colors: ['#0A1F44', '#0D3E7C', '#1579E6', '#5BAFF9', '#B9DEFF', '#EAF6FF'],
  },
  {
    id: 'pistachio',
    name: 'Pistachio',
    hex: '#1B3B1A',
    tag: 'Fresh green',
    colors: ['#1B3B1A', '#2E5D2C', '#5B8F43', '#8FCF6A', '#C7E9A5', '#F3FBE6'],
  },
  {
    id: 'lavender',
    name: 'Lavender',
    hex: '#4B2E83',
    tag: 'Soft purple',
    colors: ['#4B2E83', '#6C44D9', '#9671F6', '#BCA6FF', '#DDD0FF', '#F5F2FF'],
  },
  {
    id: 'tropical-aqua',
    name: 'Tropical Aqua',
    hex: '#004D4D',
    tag: 'Fresh aqua',
    colors: ['#004D4D', '#007E7A', '#00B3A6', '#34DCC7', '#A6F4EA', '#E8FFFB'],
  },
  {
    id: 'ruby-red',
    name: 'Ruby Red',
    hex: '#5B0A14',
    tag: 'Bold red',
    colors: ['#5B0A14', '#8F0417', '#E11D3A', '#FF4757', '#FFA3AE', '#FFE8EB'],
  },
  {
    id: 'desert-sand',
    name: 'Desert Sand',
    hex: '#3E2A1F',
    tag: 'Warm earth',
    colors: ['#3E2A1F', '#6B4426', '#A0673A', '#D9A870', '#F4D9B6', '#FFF6E8'],
  },
  {
    id: 'electric-cyan',
    name: 'Electric Cyan',
    hex: '#001F2E',
    tag: 'Bold cyan',
    colors: ['#001F2E', '#003E5C', '#007EA7', '#00C2FF', '#7BEFFF', '#E6FCFF'],
  },
  {
    id: 'olive-luxe',
    name: 'Olive Luxe',
    hex: '#2B3A0A',
    tag: 'Rich olive',
    colors: ['#2B3A0A', '#4D6B17', '#7A9F2A', '#B4D658', '#D9EC9A', '#F5FAE6'],
  },
  {
    id: 'peach-sorbet',
    name: 'Peach Sorbet',
    hex: '#7A2E1E',
    tag: 'Soft peach',
    colors: ['#7A2E1E', '#C24D33', '#FF7A59', '#FFA98A', '#FFD6C2', '#FFF4EF'],
  },
];

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

export function normalizeHex(input: string): string {
  const cleaned = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return (
      '#' +
      cleaned
        .split('')
        .map((c) => c + c)
        .join('')
        .toUpperCase()
    );
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return '#' + cleaned.toUpperCase();
  }
  return CHERRY_COLA_PALETTE.void;
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const norm = normalizeHex(hex).slice(1);
  return {
    r: parseInt(norm.slice(0, 2), 16),
    g: parseInt(norm.slice(2, 4), 16),
    b: parseInt(norm.slice(4, 6), 16),
  };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (v: number) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function mixHex(hexA: string, hexB: string, weightB: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const t = clamp(weightB, 0, 1);
  return rgbToHex(
    a.r + (b.r - a.r) * t,
    a.g + (b.g - a.g) * t,
    a.b + (b.b - a.b) * t
  );
}

export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const srgb = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

function rgbaFromHex(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export interface AdaptiveThemeTokens {
  bgBase: string;
  isLightBg: boolean;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  surfaceCard: string;
  surfaceElevated: string;
  surfaceNav: string;
  borderSubtle: string;
  borderStrong: string;
  inputBg: string;
  inputText: string;
  inputPlaceholder: string;
  glowPrimary: string;
  glowSecondary: string;
  glowTertiary: string;
  accentBlood: string;
  accentCoral: string;
  accentBlush: string;
  accentAqua: string;
  accentViolet: string;
}

export function computeAdaptiveTheme(rawHex: string): AdaptiveThemeTokens {
  const bgBase = normalizeHex(rawHex);
  const lum = getRelativeLuminance(bgBase);
  const isLightBg = lum > 0.34;
  const { r, g, b } = hexToRgb(bgBase);
  const palette = BACKGROUND_PRESETS.find((preset) => preset.hex === bgBase);

  if (isLightBg) {
    // High-contrast Cherry Cola inks on light user-chosen backgrounds
    const darkenedSurface = mixHex(bgBase, '#2B010B', 0.08);
    return {
      bgBase,
      isLightBg: true,
      textPrimary: '#2B010B',
      textSecondary: '#540012',
      textMuted: '#72182A',
      surfaceCard: 'rgba(255, 245, 246, 0.84)',
      surfaceElevated: 'rgba(255, 250, 251, 0.94)',
      surfaceNav: 'rgba(255, 242, 244, 0.88)',
      borderSubtle: 'rgba(143, 0, 26, 0.22)',
      borderStrong: 'rgba(212, 25, 60, 0.45)',
      inputBg: 'rgba(255, 255, 255, 0.92)',
      inputText: '#2B010B',
      inputPlaceholder: 'rgba(84, 0, 18, 0.56)',
      glowPrimary: `rgba(${clamp(r - 30, 0, 255)}, ${clamp(g - 60, 0, 255)}, ${clamp(b - 40, 0, 255)}, 0.25)`,
      glowSecondary: 'rgba(212, 25, 60, 0.22)',
      glowTertiary: 'rgba(56, 232, 216, 0.16)',
      accentBlood: '#B80E30',
      accentCoral: '#D4193C',
      accentBlush: darkenedSurface,
      accentAqua: '#0D9488',
      accentViolet: '#7E22CE',
    };
  }

  const colors = palette?.colors ?? [
    CHERRY_COLA_PALETTE.void,
    CHERRY_COLA_PALETTE.cola,
    CHERRY_COLA_PALETTE.crimson,
    CHERRY_COLA_PALETTE.blood,
    CHERRY_COLA_PALETTE.coral,
    CHERRY_COLA_PALETTE.blush,
  ];
  const card = mixHex(colors[0], colors[1], 0.42);
  const elevated = mixHex(colors[0], colors[1], 0.72);

  return {
    bgBase,
    isLightBg: false,
    textPrimary: colors[5],
    textSecondary: colors[4],
    textMuted: colors[3],
    surfaceCard: rgbaFromHex(card, 0.82),
    surfaceElevated: rgbaFromHex(elevated, 0.94),
    surfaceNav: rgbaFromHex(mixHex(colors[0], colors[1], 0.2), 0.94),
    borderSubtle: rgbaFromHex(colors[3], 0.3),
    borderStrong: rgbaFromHex(colors[3], 0.62),
    inputBg: rgbaFromHex(mixHex(colors[0], colors[1], 0.18), 0.96),
    inputText: colors[5],
    inputPlaceholder: rgbaFromHex(colors[4], 0.7),
    glowPrimary: rgbaFromHex(colors[2], 0.32),
    glowSecondary: rgbaFromHex(colors[3], 0.24),
    glowTertiary: rgbaFromHex(colors[4], 0.16),
    accentBlood: colors[2],
    accentCoral: colors[3],
    accentBlush: colors[5],
    accentAqua: colors[4],
    accentViolet: colors[2],
  };
}
