import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightLeft, Sparkles, ShieldCheck } from 'lucide-react';
import { BLOOD_GROUPS, BloodGroup } from '../types/blood';
import { COMPATIBILITY_MAP } from '../data/compatibility';
import { useTheme } from '../context/ThemeContext';

interface CompatibilityDiagramProps {
  compact?: boolean;
  initialGroup?: BloodGroup;
}

/**
 * Animated SVG + interactive compatibility bridge showing how blood groups connect
 * to compatible recipients (or which donors can safely give to a selected recipient).
 */
export const CompatibilityDiagram: React.FC<CompatibilityDiagramProps> = ({
  compact = false,
  initialGroup = 'O-',
}) => {
  const { tokens, reducedMotion } = useTheme();
  const [selectedGroup, setSelectedGroup] = useState<BloodGroup>(initialGroup);
  const [mode, setMode] = useState<'donate' | 'receive'>('donate');
  const [componentType, setComponentType] = useState<'rbc' | 'plasma'>('rbc');

  const profile = COMPATIBILITY_MAP[selectedGroup];
  const matchedGroups =
    mode === 'donate'
      ? componentType === 'rbc'
        ? profile.canDonateRedCellsTo
        : profile.canDonatePlasmaTo
      : componentType === 'rbc'
      ? profile.canReceiveRedCellsFrom
      : profile.canReceivePlasmaFrom;

  const targetYStep = 340 / (BLOOD_GROUPS.length + 1);

  return (
    <div className="rs-card rounded-3xl p-5 sm:p-7">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
            style={{ color: tokens.accentAqua }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive Signal Compatibility Bridge</span>
          </div>
          <h3
            className="mt-1 font-display text-xl sm:text-2xl font-bold"
            style={{ color: tokens.textPrimary }}
          >
            {mode === 'donate'
              ? `${selectedGroup} Donor → Compatible Recipients`
              : `${selectedGroup} Recipient ← Compatible Donors`}
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode((m) => (m === 'donate' ? 'receive' : 'donate'))}
            className="rs-btn-secondary flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
          >
            <ArrowRightLeft className="h-3.5 w-3.5" style={{ color: tokens.accentCoral }} />
            <span>
              {mode === 'donate' ? 'Switch: Who Can Give To Me?' : 'Switch: Who Can I Donate To?'}
            </span>
          </button>

          {!compact && (
            <div
              className="flex rounded-full p-0.5"
              style={{ border: `1px solid ${tokens.borderSubtle}`, background: tokens.inputBg }}
            >
              <button
                type="button"
                onClick={() => setComponentType('rbc')}
                className="rounded-full px-3 py-1 text-xs font-semibold transition-colors"
                style={{
                  background: componentType === 'rbc' ? '#D4193C' : 'transparent',
                  color: componentType === 'rbc' ? '#FFE7EA' : tokens.textMuted,
                }}
              >
                Red Cells
              </button>
              <button
                type="button"
                onClick={() => setComponentType('plasma')}
                className="rounded-full px-3 py-1 text-xs font-semibold transition-colors"
                style={{
                  background: componentType === 'plasma' ? '#8F001A' : 'transparent',
                  color: componentType === 'plasma' ? '#FFE7EA' : tokens.textMuted,
                }}
              >
                Plasma
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Group selector pills */}
      <div
        className="mt-5 grid grid-cols-4 sm:grid-cols-8 gap-2"
        role="group"
        aria-label="Select blood group"
      >
        {BLOOD_GROUPS.map((bg) => {
          const active = bg === selectedGroup;
          const isMatched = matchedGroups.includes(bg);
          return (
            <button
              key={bg}
              type="button"
              onClick={() => setSelectedGroup(bg)}
              aria-pressed={active}
              className="relative rounded-xl py-2.5 px-2 text-center font-mono-tech text-sm font-bold transition-all duration-200"
              style={{
                background: active
                  ? 'linear-gradient(135deg, #D4193C, #8F001A)'
                  : isMatched
                  ? 'rgba(56, 232, 216, 0.14)'
                  : 'rgba(255, 255, 255, 0.04)',
                border: `1px solid ${
                  active
                    ? '#FF6B7A'
                    : isMatched
                    ? 'rgba(56, 232, 216, 0.55)'
                    : tokens.borderSubtle
                }`,
                color: active ? '#FFE7EA' : tokens.textPrimary,
                transform: active ? 'translateY(-2px)' : undefined,
              }}
            >
              {bg}
            </button>
          );
        })}
      </div>

      {/* Animated Connection Bridge */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Desktop / Tablet Horizontal SVG Bridge */}
        <div
          className="hidden sm:block lg:col-span-8 rounded-2xl p-3 overflow-hidden"
          style={{
            background: tokens.isLightBg ? 'rgba(43, 1, 11, 0.06)' : 'rgba(18, 1, 6, 0.55)',
            border: `1px solid ${tokens.borderSubtle}`,
          }}
        >
          <svg
            viewBox="0 0 720 340"
            className="w-full h-auto"
            role="img"
            aria-label={`Compatibility connection map for blood group ${selectedGroup}`}
          >
            <defs>
              <linearGradient id="compatActiveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D4193C" />
                <stop offset="55%" stopColor="#FF6B7A" />
                <stop offset="100%" stopColor="#38E8D8" />
              </linearGradient>
              <filter id="compatGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {BLOOD_GROUPS.map((target, idx) => {
              const ty = (idx + 1) * targetYStep;
              const isMatch = matchedGroups.includes(target);
              const startX = mode === 'donate' ? 148 : 572;
              const endX = mode === 'donate' ? 545 : 175;
              const pathD = `M ${startX} 170 C 350 170, 360 ${ty.toFixed(1)}, ${endX} ${ty.toFixed(1)}`;

              return (
                <g key={target}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isMatch ? 'url(#compatActiveGrad)' : 'rgba(255, 107, 122, 0.14)'}
                    strokeWidth={isMatch ? 3 : 1.2}
                    strokeOpacity={isMatch ? 0.48 : 1}
                    strokeDasharray={isMatch ? 'none' : '4 5'}
                  />
                  {isMatch && !reducedMotion && (
                    <motion.path
                      d={pathD}
                      fill="none"
                      stroke="#38E8D8"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeDasharray="12 46"
                      filter="url(#compatGlow)"
                      animate={{ strokeDashoffset: [0, -58] }}
                      transition={{
                        duration: 1.5 + (idx % 3) * 0.25,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />
                  )}
                </g>
              );
            })}

            {/* Source Node */}
            <g transform={`translate(${mode === 'donate' ? 92 : 628}, 170)`}>
              <circle
                r="52"
                fill="rgba(212, 25, 60, 0.25)"
                stroke="#FF6B7A"
                strokeWidth="2.5"
                filter="url(#compatGlow)"
              />
              <circle r="38" fill="#8F001A" stroke="#FFE7EA" strokeOpacity="0.4" strokeWidth="1.5" />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill="#FFE7EA"
                fontSize="22"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
              >
                {selectedGroup}
              </text>
              <text
                x="0"
                y="22"
                textAnchor="middle"
                fill="#FF6B7A"
                fontSize="9.5"
                fontWeight="700"
                letterSpacing="1"
              >
                {mode === 'donate' ? 'DONOR' : 'PATIENT'}
              </text>
            </g>

            {/* Target Nodes Column */}
            {BLOOD_GROUPS.map((target, idx) => {
              const ty = (idx + 1) * targetYStep;
              const tx = mode === 'donate' ? 605 : 115;
              const isMatch = matchedGroups.includes(target);
              return (
                <g
                  key={target}
                  transform={`translate(${tx}, ${ty})`}
                  onClick={() => setSelectedGroup(target)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x="-54"
                    y="-16"
                    width="108"
                    height="32"
                    rx="16"
                    fill={isMatch ? '#D4193C' : 'rgba(84, 0, 18, 0.45)'}
                    stroke={isMatch ? '#38E8D8' : 'rgba(255, 107, 122, 0.25)'}
                    strokeWidth={isMatch ? 1.8 : 1}
                  />
                  <text
                    x="-12"
                    y="5"
                    textAnchor="middle"
                    fill="#FFE7EA"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {target}
                  </text>
                  <text
                    x="24"
                    y="4"
                    textAnchor="middle"
                    fill={isMatch ? '#38E8D8' : '#D699A3'}
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    {isMatch ? 'MATCH' : '—'}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile Compact Signal Bridge (Crisp & Legible on 375px phones) */}
        <div
          className="sm:hidden rounded-2xl p-4 space-y-3"
          style={{
            background: tokens.isLightBg ? 'rgba(43, 1, 11, 0.06)' : 'rgba(18, 1, 6, 0.55)',
            border: `1px solid ${tokens.borderSubtle}`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-xs font-bold uppercase" style={{ color: tokens.textMuted }}>
              {mode === 'donate' ? 'Selected Donor' : 'Selected Patient'}
            </span>
            <span className="rounded-xl bg-[#8F001A] px-3 py-1 font-mono-tech text-base font-extrabold text-[#FFE7EA] border border-[#FF6B7A]/50">
              {selectedGroup}
            </span>
          </div>
          <div className="h-0.5 w-full rounded-full bg-gradient-to-r from-[#D4193C] via-[#FF6B7A] to-[#38E8D8]" />
          <div className="grid grid-cols-2 gap-2">
            {BLOOD_GROUPS.map((target) => {
              const isMatch = matchedGroups.includes(target);
              return (
                <button
                  key={target}
                  type="button"
                  onClick={() => setSelectedGroup(target)}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold"
                  style={{
                    background: isMatch ? 'rgba(212, 25, 60, 0.32)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${isMatch ? '#38E8D8' : tokens.borderSubtle}`,
                    color: tokens.textPrimary,
                  }}
                >
                  <span className="font-mono-tech">{target}</span>
                  <span style={{ color: isMatch ? '#38E8D8' : tokens.textMuted }}>
                    {isMatch ? 'MATCH' : '—'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scientific Summary Panel */}
        <div className="lg:col-span-4 space-y-3">
          <div
            className="rounded-2xl p-4"
            style={{
              background: tokens.surfaceElevated,
              border: `1px solid ${tokens.borderStrong}`,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-2xl font-extrabold text-[#FF6B7A]">
                {selectedGroup}
              </span>
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                style={{
                  background: 'rgba(56, 232, 216, 0.14)',
                  color: tokens.accentAqua,
                }}
              >
                {profile.badgeNote}
              </span>
            </div>

            <dl className="mt-4 space-y-2.5 text-xs sm:text-sm">
              <div>
                <dt className="font-semibold" style={{ color: tokens.textMuted }}>
                  Surface Antigens
                </dt>
                <dd style={{ color: tokens.textPrimary }}>{profile.antigens}</dd>
              </div>
              <div>
                <dt className="font-semibold" style={{ color: tokens.textMuted }}>
                  Plasma Antibodies
                </dt>
                <dd style={{ color: tokens.textPrimary }}>{profile.antibodies}</dd>
              </div>
              <div>
                <dt className="font-semibold" style={{ color: tokens.textMuted }}>
                  {mode === 'donate'
                    ? `Compatible ${componentType === 'rbc' ? 'Red Cell' : 'Plasma'} Recipients (${matchedGroups.length})`
                    : `Compatible ${componentType === 'rbc' ? 'Red Cell' : 'Plasma'} Donors (${matchedGroups.length})`}
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {matchedGroups.map((g) => (
                    <span
                      key={g}
                      className="rounded-lg px-2 py-0.5 font-mono-tech text-xs font-bold"
                      style={{
                        background: 'rgba(212, 25, 60, 0.25)',
                        border: '1px solid rgba(255, 107, 122, 0.45)',
                        color: tokens.textPrimary,
                      }}
                    >
                      {g}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div
            className="flex items-start gap-2.5 rounded-2xl p-3.5 text-xs"
            style={{
              background: 'rgba(56, 232, 216, 0.08)',
              border: '1px solid rgba(56, 232, 216, 0.28)',
              color: tokens.textSecondary,
            }}
          >
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#38E8D8]" />
            <p>
              Educational reference only: hospital blood banks perform full laboratory cross-matching
              before every transfusion.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
