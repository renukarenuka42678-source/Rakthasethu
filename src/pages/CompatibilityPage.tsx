import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, ShieldAlert } from 'lucide-react';
import { BLOOD_GROUPS } from '../types/blood';
import { COMPATIBILITY_MAP, canDonateRedCells } from '../data/compatibility';
import { useTheme } from '../context/ThemeContext';
import { CompatibilityDiagram } from '../components/CompatibilityDiagram';
import { PageTransition } from '../components/PageTransition';

export const CompatibilityPage: React.FC = () => {
  const { tokens } = useTheme();

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <span
              className="font-mono-tech text-xs font-bold uppercase tracking-widest"
              style={{ color: tokens.accentAqua }}
            >
              ABO &amp; Rh(D) Antigen Science
            </span>
            <h1
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight"
              style={{ color: tokens.textPrimary }}
            >
              Blood Compatibility Explorer
            </h1>
            <p className="text-sm sm:text-base" style={{ color: tokens.textSecondary }}>
              Visualize how red blood cells and plasma connect across all 8 ABO/Rh groups. Tap any
              blood group to trace live animated compatibility bridges.
            </p>
          </div>

          <Link
            to="/register"
            className="rs-btn-primary inline-flex shrink-0 items-center gap-2 self-start rounded-full px-5 py-3 text-sm font-bold"
          >
            <span>Register Your Blood Group</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </header>

        {/* Animated Diagram */}
        <CompatibilityDiagram />

        {/* Full Matrix Table (Desktop) & Card Grid (Mobile) */}
        <section aria-labelledby="matrix-title" className="space-y-4">
          <h2 id="matrix-title" className="font-display text-2xl font-bold" style={{ color: tokens.textPrimary }}>
            Red Blood Cell Compatibility Matrix
          </h2>

          <div className="hidden md:block rs-card overflow-hidden rounded-3xl">
            <table className="w-full text-center border-collapse">
              <thead>
                <tr
                  style={{
                    background: 'rgba(212, 25, 60, 0.22)',
                    borderBottom: `1px solid ${tokens.borderStrong}`,
                  }}
                >
                  <th className="px-4 py-3.5 text-left font-mono-tech text-xs font-bold" style={{ color: tokens.textPrimary }}>
                    Donor ↓ \ Recipient →
                  </th>
                  {BLOOD_GROUPS.map((rec) => (
                    <th key={rec} className="px-3 py-3.5 font-mono-tech text-xs font-bold text-[#38E8D8]">
                      {rec}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BLOOD_GROUPS.map((donor, idx) => (
                  <tr
                    key={donor}
                    style={{
                      borderBottom:
                        idx < BLOOD_GROUPS.length - 1 ? `1px solid ${tokens.borderSubtle}` : 'none',
                    }}
                  >
                    <th className="px-4 py-3 text-left font-mono-tech text-sm font-extrabold text-[#FF6B7A]">
                      {donor}
                    </th>
                    {BLOOD_GROUPS.map((rec) => {
                      const ok = canDonateRedCells(donor, rec);
                      return (
                        <td key={rec} className="px-3 py-3">
                          {ok ? (
                            <span
                              title={`${donor} can donate red cells to ${rec}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#D4193C]/30 text-[#38E8D8] border border-[#38E8D8]/40"
                            >
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          ) : (
                            <span className="text-xs opacity-30" style={{ color: tokens.textMuted }}>
                              ·
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-3 md:hidden">
            {BLOOD_GROUPS.map((donor) => (
              <div key={donor} className="rs-card rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-lg font-extrabold text-[#FF6B7A]">
                    Donor {donor}
                  </span>
                  <span className="text-[11px]" style={{ color: tokens.textMuted }}>
                    {COMPATIBILITY_MAP[donor].badgeNote}
                  </span>
                </div>
                <div className="text-xs" style={{ color: tokens.textSecondary }}>
                  <strong>Can donate red cells to:</strong>{' '}
                  {COMPATIBILITY_MAP[donor].canDonateRedCellsTo.join(', ')}
                </div>
              </div>
            ))}
          </div>

          <div
            className="rs-card flex items-start gap-3 rounded-2xl p-4 text-xs sm:text-sm"
            style={{ borderColor: tokens.borderStrong }}
          >
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B7A]" />
            <p style={{ color: tokens.textSecondary }}>
              Blood compatibility charts are educational. Hospital transfusion labs always perform
              antibody screening and direct cross-matching before administering blood.
            </p>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};
