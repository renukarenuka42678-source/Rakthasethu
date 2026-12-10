import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AdaptiveThemeTokens,
  CHERRY_COLA_PALETTE,
  computeAdaptiveTheme,
  normalizeHex,
} from '../utils/colorTheme';

interface ThemeContextValue {
  bgColor: string;
  setBgColor: (hex: string) => void;
  resetBgColor: () => void;
  tokens: AdaptiveThemeTokens;
  reducedMotion: boolean;
}

const STORAGE_KEY = 'rakthasethu_bg_color_v1';

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bgColor, setBgColorState] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? normalizeHex(saved) : CHERRY_COLA_PALETTE.void;
    } catch {
      return CHERRY_COLA_PALETTE.void;
    }
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const tokens = useMemo(() => computeAdaptiveTheme(bgColor), [bgColor]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bg-base', tokens.bgBase);
    root.style.setProperty('--text-primary', tokens.textPrimary);
    root.style.setProperty('--text-secondary', tokens.textSecondary);
    root.style.setProperty('--text-muted', tokens.textMuted);
    root.style.setProperty('--surface-card', tokens.surfaceCard);
    root.style.setProperty('--surface-elevated', tokens.surfaceElevated);
    root.style.setProperty('--surface-nav', tokens.surfaceNav);
    root.style.setProperty('--border-subtle', tokens.borderSubtle);
    root.style.setProperty('--border-strong', tokens.borderStrong);
    root.style.setProperty('--input-bg', tokens.inputBg);
    root.style.setProperty('--input-text', tokens.inputText);
    root.style.setProperty('--input-placeholder', tokens.inputPlaceholder);
    root.style.setProperty('--glow-primary', tokens.glowPrimary);
    root.style.setProperty('--glow-secondary', tokens.glowSecondary);
    root.style.setProperty('--glow-tertiary', tokens.glowTertiary);
    root.style.setProperty('--accent-blood', tokens.accentBlood);
    root.style.setProperty('--accent-coral', tokens.accentCoral);
    root.style.setProperty('--accent-blush', tokens.accentBlush);
    root.style.setProperty('--accent-aqua', tokens.accentAqua);
    root.style.setProperty('--accent-violet', tokens.accentViolet);
    root.dataset.themeMode = tokens.isLightBg ? 'light' : 'dark';
  }, [tokens]);

  const setBgColor = (hex: string) => {
    const norm = normalizeHex(hex);
    setBgColorState(norm);
    try {
      localStorage.setItem(STORAGE_KEY, norm);
    } catch {
      // Ignore storage failures in private modes
    }
  };

  const resetBgColor = () => setBgColor(CHERRY_COLA_PALETTE.void);

  return (
    <ThemeContext.Provider
      value={{
        bgColor,
        setBgColor,
        resetBgColor,
        tokens,
        reducedMotion,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
