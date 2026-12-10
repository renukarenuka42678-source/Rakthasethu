import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertTriangle,
  HeartPulse,
  Sparkles,
} from 'lucide-react';
import {
  BOYS_GIRLS_COMPARISON,
  GLOBAL_HEMOGLOBIN_NOTE,
  MEDICAL_SCREENING_NOTICE,
  RULES_AND_INFO_SECTIONS,
  SAME_FOR_EVERYONE,
  TIPS_FOR_GIRLS,
} from '../data/bloodGuidance';
import { useTheme } from '../context/ThemeContext';
import { PageTransition } from '../components/PageTransition';

export const GuidancePage: React.FC = () => {
  const { tokens } = useTheme();

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <header className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono-tech text-xs font-bold uppercase tracking-widest"
            style={{
              background: 'rgba(212, 25, 60, 0.22)',
              border: `1px solid ${tokens.borderStrong}`,
              color: tokens.accentCoral,
            }}
          >
            <HeartPulse className="h-3.5 w-3.5" />
            <span>Official Guidance · Preserved Eligibility Standard</span>
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1
                className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight"
                style={{ color: tokens.textPrimary }}
              >
                RULES AND INFORMATIONS
              </h1>
              <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: tokens.textSecondary }}>
                Read every requirement carefully before donating blood. These standards preserve safe
                donor thresholds and recovery intervals.
              </p>
            </div>

            <Link
              to="/register"
              className="rs-btn-primary inline-flex shrink-0 items-center gap-2 self-start rounded-full px-6 py-3 text-sm font-bold"
            >
              <span>LINK: Register Here</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </header>
{/* Core Rules & Information in exact Blood.txt sequential order */}
        <section aria-label="Donation rules and requirements" className="space-y-5">
          {RULES_AND_INFO_SECTIONS.map((section) => {
            const isDeferral = section.id.includes('deferral');
            const isGap = section.id === 'gap-between-donations';
            return (
              <article key={section.id} className="rs-card rounded-3xl p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  {isDeferral ? (
                    <AlertTriangle className="h-5 w-5 text-[#FF6B7A]" />
                  ) : isGap ? (
                    <Clock className="h-5 w-5 text-[#38E8D8]" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5 text-[#FF6B7A]" />
                  )}
                  <h2
                    className="font-display text-xl sm:text-2xl font-bold"
                    style={{ color: tokens.textPrimary }}
                  >
                    {section.title}
                  </h2>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm sm:text-base leading-relaxed" style={{ color: tokens.textSecondary }}>
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B7A]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </section>
        {/* Hospital Screening Disclaimer */}
        <div
          role="note"
          className="rs-card-elevated flex items-start gap-3 rounded-2xl p-4 sm:p-5"
          style={{ borderColor: tokens.accentAqua }}
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#38E8D8]" />
          <p className="text-sm leading-relaxed" style={{ color: tokens.textPrimary }}>
            {MEDICAL_SCREENING_NOTICE}
          </p>
        </div>

        

        {/* LINK: register here — placed right after "Before you donate" as in Blood.txt */}
        <div className="rs-card-elevated rounded-3xl p-6 sm:p-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#38E8D8]">
              LINK: register here
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold" style={{ color: tokens.textPrimary }}>
              Ready to proceed to the Donor Registration Form?
            </h2>
          </div>
          <Link
            to="/register"
            className="rs-btn-primary inline-flex items-center gap-2 self-start sm:self-center rounded-full px-6 py-3.5 text-sm font-bold"
          >
            <span>Register Here</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Eligibility for BOYS and GIRLS Compare */}
        <section aria-labelledby="compare-heading" className="space-y-5">
          <div>
            <span
              className="font-mono-tech text-xs font-bold uppercase tracking-widest"
              style={{ color: tokens.accentCoral }}
            >
              Gender-Aware Guidance
            </span>
            <h2
              id="compare-heading"
              className="mt-1 font-display text-2xl sm:text-3xl font-bold"
              style={{ color: tokens.textPrimary }}
            >
              Eligibility for BOYS and GIRLS compare
            </h2>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block rs-card overflow-hidden rounded-3xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr
                  style={{
                    background: 'rgba(212, 25, 60, 0.22)',
                    borderBottom: `1px solid ${tokens.borderStrong}`,
                  }}
                >
                  <th className="px-6 py-4 font-display text-sm font-bold" style={{ color: tokens.textPrimary }}>
                    Criteria
                  </th>
                  <th className="px-6 py-4 font-display text-sm font-bold text-[#38E8D8]">
                    Boys / men
                  </th>
                  <th className="px-6 py-4 font-display text-sm font-bold text-[#FF6B7A]">
                    Girls / women
                  </th>
                </tr>
              </thead>
              <tbody>
                {BOYS_GIRLS_COMPARISON.map((row, i) => (
                  <tr
                    key={row.criteria}
                    style={{
                      borderBottom:
                        i < BOYS_GIRLS_COMPARISON.length - 1
                          ? `1px solid ${tokens.borderSubtle}`
                          : 'none',
                    }}
                  >
                    <td className="px-6 py-3.5 text-sm font-semibold" style={{ color: tokens.textPrimary }}>
                      {row.criteria}
                    </td>
                    <td className="px-6 py-3.5 text-sm" style={{ color: tokens.textSecondary }}>
                      {row.boysMen}
                    </td>
                    <td className="px-6 py-3.5 text-sm" style={{ color: tokens.textSecondary }}>
                      {row.girlsWomen}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Layout (Prevents horizontal overflow on narrow phones) */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {BOYS_GIRLS_COMPARISON.map((row) => (
              <div key={row.criteria} className="rs-card rounded-2xl p-4 space-y-2">
                <div className="font-display text-sm font-bold" style={{ color: tokens.textPrimary }}>
                  {row.criteria}
                </div>
                <div className="grid grid-cols-1 gap-2 text-xs">
                  <div className="rounded-xl p-2.5" style={{ background: 'rgba(56, 232, 216, 0.08)' }}>
                    <span className="block font-bold text-[#38E8D8]">Boys / men</span>
                    <span style={{ color: tokens.textSecondary }}>{row.boysMen}</span>
                  </div>
                  <div className="rounded-xl p-2.5" style={{ background: 'rgba(255, 107, 122, 0.1)' }}>
                    <span className="block font-bold text-[#FF6B7A]">Girls / women</span>
                    <span style={{ color: tokens.textSecondary }}>{row.girlsWomen}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Same for Everyone + Tips for Girls */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rs-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-[#38E8D8]" />
              <h2 className="font-display text-xl font-bold" style={{ color: tokens.textPrimary }}>
                Same for everyone
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed" style={{ color: tokens.textSecondary }}>
              {SAME_FOR_EVERYONE.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38E8D8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rs-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#FF6B7A]" />
              <h2 className="font-display text-xl font-bold" style={{ color: tokens.textPrimary }}>
                Tips for girls
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed" style={{ color: tokens.textSecondary }}>
              {TIPS_FOR_GIRLS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B7A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p
              className="rounded-2xl p-3.5 text-xs leading-relaxed"
              style={{
                background: 'rgba(192, 132, 252, 0.1)',
                border: '1px solid rgba(192, 132, 252, 0.3)',
                color: tokens.textPrimary,
              }}
            >
              {GLOBAL_HEMOGLOBIN_NOTE}
            </p>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};
