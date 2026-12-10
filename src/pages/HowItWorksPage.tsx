import React from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardCheck,
  UserPlus,
  GitCompareArrows,
  Stethoscope,
  RefreshCw,
  ArrowRight,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PageTransition } from '../components/PageTransition';
import { MEDICAL_SCREENING_NOTICE } from '../data/bloodGuidance';

const STEPS = [
  {
    step: '01',
    title: 'Check Basic Eligibility & Rules',
    description:
      'Review age (18–65), weight (at least 45 kg), temporary deferrals, and gender-specific recovery gaps before heading out.',
    icon: ClipboardCheck,
    linkTo: '/guidance',
    linkLabel: 'Open Rules & Guidance',
    accent: '#FF6B7A',
  },
  {
    step: '02',
    title: 'Register Your Donor Profile (< 1 min)',
    description:
      'Enter your blood group, city, weight, and last-donated status. Instant eligibility checks highlight any age, weight, or health fault statements clearly.',
    icon: UserPlus,
    linkTo: '/register',
    linkLabel: 'Go to Register Form',
    accent: '#D4193C',
  },
  {
    step: '03',
    title: 'Explore Blood Compatibility & Urgent Requests',
    description:
      'See how your blood group bridges to compatible recipients and inspect sample emergency requests and patient hospital locations.',
    icon: GitCompareArrows,
    linkTo: '/compatibility',
    linkLabel: 'View Compatibility Map',
    accent: '#38E8D8',
  },
  {
    step: '04',
    title: 'On-Site Hospital Clinical Screening',
    description:
      'Hospital and blood bank staff run the finger-prick hemoglobin test (at least 12.5 g/dL), check vitals, and make the final medical decision.',
    icon: Stethoscope,
    linkTo: '/guidance',
    linkLabel: 'Before You Donate Tips',
    accent: '#C084FC',
  },
  {
    step: '05',
    title: 'Healthy Recovery & Next Bridge Window',
    description:
      'Respect the gap between donations — about 3 months (90 days) for men and 4 months (120 days) for women — so donors stay strong year-round.',
    icon: RefreshCw,
    linkTo: '/dashboard',
    linkLabel: 'Open Donor Dashboard',
    accent: '#FF6B7A',
  },
];

const SOCIETAL_MYTHS = [
  {
    myth: 'Myth: "Donating blood weakens women permanently."',
    truth:
      'With adequate hemoglobin (at least 12.5 g/dL), iron-rich meals, and a 4-month (120-day) recovery gap, healthy women can safely donate up to 3 times a year when cleared by staff.',
  },
  {
    myth: 'Myth: "Blood is only needed during major highway accidents."',
    truth:
      'Maternal care wards, pediatric thalassemia transfusions, cancer surgeries, and rural district hospitals rely on steady daily availability across all 8 ABO/Rh groups.',
  },
  {
    myth: 'Myth: "Everyone automatically knows their blood compatibility."',
    truth:
      'Interactive visualizers help donors and families understand red-cell vs plasma matches — while reminding everyone that hospital lab cross-matching is mandatory.',
  },
];

export const HowItWorksPage: React.FC = () => {
  const { tokens } = useTheme();

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
        <header className="max-w-3xl space-y-3">
          <span
            className="font-mono-tech text-xs font-bold uppercase tracking-widest"
            style={{ color: tokens.accentAqua }}
          >
            The Rakthasethu Journey
          </span>
          <h1
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight"
            style={{ color: tokens.textPrimary }}
          >
            How the Blood Bridge Works
          </h1>
          <p className="text-base sm:text-lg leading-relaxed" style={{ color: tokens.textSecondary }}>
            From understanding verified donation rules to viewing patient requests and hospital
            locations, every step prioritizes donor safety, medical accuracy, and zero-friction
            accessibility.
          </p>
        </header>

        {/* Step cards */}
        <section aria-label="Donation bridge steps" className="space-y-4">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rs-card rounded-3xl p-6 sm:p-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                    style={{
                      background: 'rgba(212, 25, 60, 0.16)',
                      borderColor: item.accent,
                      color: item.accent,
                    }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-mono-tech text-xs font-bold" style={{ color: item.accent }}>
                      STEP {item.step}
                    </div>
                    <h2
                      className="mt-0.5 font-display text-xl font-bold"
                      style={{ color: tokens.textPrimary }}
                    >
                      {item.title}
                    </h2>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed" style={{ color: tokens.textSecondary }}>
                      {item.description}
                    </p>
                  </div>
                </div>

                <Link
                  to={item.linkTo}
                  className="rs-btn-secondary inline-flex shrink-0 items-center gap-2 self-start sm:self-center rounded-full px-4 py-2 text-xs font-semibold"
                >
                  <span>{item.linkLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </section>

        {/* Societal & Community Awareness */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF6B7A]">
            <Users className="h-4 w-4" />
            <span>Breaking Societal Barriers &amp; Myths</span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {SOCIETAL_MYTHS.map((card) => (
              <div key={card.myth} className="rs-card rounded-2xl p-5 space-y-2.5">
                <h3 className="font-display text-base font-bold text-[#FF6B7A]">{card.myth}</h3>
                <p className="text-sm leading-relaxed" style={{ color: tokens.textSecondary }}>
                  {card.truth}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Screening disclaimer */}
        <div
          className="rs-card-elevated flex items-start gap-3.5 rounded-3xl p-6"
          style={{ borderColor: tokens.borderStrong }}
        >
          <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-[#38E8D8]" />
          <div className="space-y-1">
            <h2 className="font-display text-base font-bold" style={{ color: tokens.textPrimary }}>
              Final Medical Decision Belongs to Hospital Staff
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: tokens.textSecondary }}>
              {MEDICAL_SCREENING_NOTICE}
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
