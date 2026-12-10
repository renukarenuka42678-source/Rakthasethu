import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, HeartPulse } from 'lucide-react';
import { MEDICAL_SCREENING_NOTICE } from '../data/bloodGuidance';
import { useTheme } from '../context/ThemeContext';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { tokens } = useTheme();

  return (
    <footer
      className="mt-20 border-t transition-colors duration-500"
      style={{
        borderColor: tokens.borderSubtle,
        background: tokens.surfaceNav,
      }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Medical Screening & Demo Data Notice */}
        <div
          className="mb-10 flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between"
          style={{
            background: tokens.surfaceCard,
            border: `1px solid ${tokens.borderStrong}`,
          }}
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B7A]" />
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: tokens.textSecondary }}>
              <strong style={{ color: tokens.textPrimary }}>Screening &amp; Privacy Notice:</strong>{' '}
              {MEDICAL_SCREENING_NOTICE} All patient requests, hospitals, donor profiles, and
              network statistics displayed here are clearly labeled <strong>demo / sample data</strong>{' '}
              stored only in your local browser.
            </p>
          </div>
          <Link
            to="/guidance"
            className="rs-btn-secondary shrink-0 self-start sm:self-center rounded-full px-4 py-2 text-xs font-semibold"
          >
            Read Official Rules
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <BrandLogo size={36} />
              <span className="font-display text-lg font-bold" style={{ color: tokens.textPrimary }}>
                Rakthasethu — The Blood Bridge
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed" style={{ color: tokens.textMuted }}>
              Every drop is a bridge to someone’s tomorrow. Built to demystify eligibility, honor
              diverse societal perspectives, and visualize human compatibility with clarity and care.
            </p>
          </div>

          <div>
            <h3
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: tokens.accentCoral }}
            >
              Explore Pages
            </h3>
            <ul className="mt-3 space-y-2 text-sm" style={{ color: tokens.textSecondary }}>
              <li>
                <Link to="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:underline">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/guidance" className="hover:underline">
                  Donation Guidance
                </Link>
              </li>
              <li>
                <Link to="/compatibility" className="hover:underline">
                  Blood Compatibility
                </Link>
              </li>
              <li>
                <Link to="/requests" className="hover:underline">
                  Blood Requests
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: tokens.accentCoral }}
            >
              Donor Portal (Demo)
            </h3>
            <ul className="mt-3 space-y-2 text-sm" style={{ color: tokens.textSecondary }}>
              <li>
                <Link to="/register" className="hover:underline">
                  Register Here
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:underline">
                  Demo Sign In
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:underline">
                  Donor Dashboard
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:underline">
                  Contact &amp; Help
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center"
          style={{ borderColor: tokens.borderSubtle, color: tokens.textMuted }}
        >
          <p>Rakthasethu · Cherry Cola Visual System · Educational &amp; Demo Web Application</p>
          <p className="flex items-center gap-1.5">
            <HeartPulse className="h-3.5 w-3.5 text-[#FF6B7A]" />
            <span>Hospital staff always make the final donation screening decision.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
