import React, { useEffect, useRef, useState } from 'react';
import { Palette, RotateCcw, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { BACKGROUND_PRESETS } from '../utils/colorTheme';

/**
 * Single user-controlled background color picker.
 * Smoothly updates background color, drifting ambient glow, and contrast-safe UI tokens.
 */
export const BackgroundPicker: React.FC = () => {
  const { bgColor, setBgColor, resetBgColor, tokens } = useTheme();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutsideClick);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onOutsideClick);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  return (
    <div ref={panelRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Color theme picker, current background color ${bgColor}`}
        className="rs-btn-secondary flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide"
      >
        <span
          className="h-4 w-4 rounded-full border border-white/40 shadow-sm transition-colors duration-300"
          style={{ backgroundColor: bgColor }}
        />
        <Palette className="h-3.5 w-3.5" style={{ color: tokens.accentCoral }} />
        <span className="hidden sm:inline">Theme</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Background color picker"
          className="rs-card-elevated absolute right-0 z-50 mt-2.5 w-[min(22rem,calc(100vw-2rem))] rounded-2xl p-4 shadow-2xl"
        >
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider" style={{ color: tokens.accentCoral }}>
                Choose a color palette
              </p>
              <p className="text-xs" style={{ color: tokens.textMuted }}>
                Colors and contrast update together
              </p>
            </div>
            <button
              type="button"
              onClick={resetBgColor}
              title="Reset to Cherry Cola"
              className="rs-btn-secondary flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium"
              style={{
                border: `1px solid ${tokens.borderSubtle}`,
                color: tokens.textSecondary,
              }}
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>

          <div className="mb-3 grid max-h-[min(58vh,30rem)] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
            {BACKGROUND_PRESETS.map((preset) => {
              const active = bgColor.toUpperCase() === preset.hex.toUpperCase();
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setBgColor(preset.hex)}
                  aria-pressed={active}
                  aria-label={`Select ${preset.name} palette`}
                  className="theme-preset rs-btn-hover rounded-xl p-2 text-left transition-all"
                  style={{
                    background: active ? tokens.surfaceElevated : 'rgba(255,255,255,0.035)',
                    border: `1px solid ${active ? tokens.accentCoral : tokens.borderSubtle}`,
                  }}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold" style={{ color: tokens.textPrimary }}>
                      {preset.name}
                    </span>
                    <span className="shrink-0 text-xs" style={{ color: tokens.textMuted }}>
                      {preset.tag}
                    </span>
                    {active && <Check aria-hidden="true" className="h-4 w-4 shrink-0" style={{ color: tokens.accentCoral }} />}
                  </span>
                  <span className="mt-2 flex gap-1" aria-hidden="true">
                    {preset.colors.map((color) => (
                      <span
                        key={color}
                        className="h-2.5 min-w-0 flex-1 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="flex items-center justify-between gap-3 rounded-xl p-2.5"
            style={{
              border: `1px solid ${tokens.borderSubtle}`,
              background: tokens.inputBg,
            }}
          >
            <label htmlFor="rs-bg-color-input" className="text-sm font-medium" style={{ color: tokens.textSecondary }}>
              Custom Color
            </label>
            <div className="flex items-center gap-2">
              <span className="text-sm" style={{ color: tokens.textPrimary }}>
                {bgColor}
              </span>
              <input
                id="rs-bg-color-input"
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                aria-label="Choose custom background color"
                className="h-7 w-9 cursor-pointer rounded border-0 bg-transparent p-0"
              />
            </div>
          </div>

        </div>
      )}
    </div>
  );
};
