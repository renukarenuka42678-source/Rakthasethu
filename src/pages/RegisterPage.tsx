import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertOctagon,
  CheckCircle2,
  Droplets,
  Info,
  Loader2,
  ShieldAlert,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { BLOOD_GROUPS, DonorGender, LastDonatedChoice, RegistrationDraft } from '../types/blood';
import { evaluateRegistration } from '../utils/eligibility';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { MEDICAL_SCREENING_NOTICE } from '../data/bloodGuidance';
import { PageTransition } from '../components/PageTransition';

const INITIAL_DRAFT: RegistrationDraft = {
  name: '',
  age: '',
  gender: '',
  weightKg: '',
  bloodGroup: '',
  address: '',
  city: '',
  lastDonated: '',
  donatedWithinCooldown: false,
  feelingWellToday: true,
  noAlcohol24h: true,
  noTemporaryDeferrals: true,
  noPermanentDeferrals: true,
  email: '',
  phoneNumber: '',
  passcode: '',
};

export const RegisterPage: React.FC = () => {
  const { tokens } = useTheme();
  const { registerDemoDonor } = useAuth();
  const navigate = useNavigate();

  const [draft, setDraft] = useState<RegistrationDraft>(INITIAL_DRAFT);
  const [submittedAttempt, setSubmittedAttempt] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successDone, setSuccessDone] = useState(false);

  const evaluation = useMemo(() => evaluateRegistration(draft), [draft]);

  const updateField = <K extends keyof RegistrationDraft>(key: K, value: RegistrationDraft[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const fillEligibleSample = () => {
    setDraft({
      name: 'Priya Nair',
      age: '25',
      gender: 'girl_woman',
      weightKg: '53',
      bloodGroup: 'O+',
      address: '42 MG Road, Nungambakkam',
      city: 'Chennai',
      lastDonated: 'NO',
      donatedWithinCooldown: false,
      feelingWellToday: true,
      noAlcohol24h: true,
      noTemporaryDeferrals: true,
      noPermanentDeferrals: true,
      email: 'priya.demo@rakthasethu.example',
      phoneNumber: '9876543210',
      passcode: 'demo2026',
    });
    setSubmittedAttempt(false);
  };

  const previewSampleFaults = () => {
    setDraft({
      name: 'Rohan (Fault Preview)',
      age: '16',
      gender: 'boy_man',
      weightKg: '41',
      bloodGroup: 'B+',
      address: '12 Lake View Road',
      city: 'Madurai',
      lastDonated: 'YES',
      donatedWithinCooldown: true,
      feelingWellToday: false,
      noAlcohol24h: true,
      noTemporaryDeferrals: true,
      noPermanentDeferrals: true,
      email: '',
      phoneNumber: '',
      passcode: '',
    });
    setSubmittedAttempt(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedAttempt(true);

    if (!evaluation.isEligible) {
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      registerDemoDonor(draft);
      setSubmitting(false);
      setSuccessDone(true);
      window.setTimeout(() => {
        navigate('/dashboard');
      }, 900);
    }, 650);
  };

  // Show live eligibility faults immediately for age, weight, and health toggles, and show all required faults after submit attempt
  const visibleFaults = submittedAttempt
    ? evaluation.faults
    : evaluation.faults.filter((f) => {
        if (f.category === 'age' && draft.age.trim() !== '') return true;
        if (f.category === 'weight' && draft.weightKg.trim() !== '') return true;
        if (f.category === 'health') return true;
        return false;
      });

  const getFieldFault = (fieldName: string) =>
    visibleFaults.find((f) => f.field === fieldName);

  const renderFieldFault = (fieldName: string) => {
    const fault = getFieldFault(fieldName);
    if (!fault) return null;
    return (
      <p role="alert" className="mt-1.5 text-[11px] font-semibold text-[#FF6B7A]">
        {fault.message}
      </p>
    );
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2 max-w-2xl">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono-tech text-xs font-bold uppercase tracking-widest"
              style={{
                background: 'rgba(212, 25, 60, 0.22)',
                border: `1px solid ${tokens.borderStrong}`,
                color: tokens.accentCoral,
              }}
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Demo Donor Registration · Local Browser Only</span>
            </span>
            <h1
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight"
              style={{ color: tokens.textPrimary }}
            >
              Register Here
            </h1>
            <p className="text-sm sm:text-base" style={{ color: tokens.textSecondary }}>
              Complete your demo donor bridge profile in under a minute. Built-in fault statements
              check age, weight, health, and eligibility criteria from{' '}
              <Link to="/guidance" className="underline text-[#38E8D8]">
                Rules &amp; Informations
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={fillEligibleSample}
              className="rs-btn-secondary inline-flex items-center gap-2 self-start rounded-full px-4 py-2 text-xs font-semibold"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#38E8D8]" />
              <span>Fill Sample Eligible Donor</span>
            </button>
            <button
              type="button"
              onClick={previewSampleFaults}
              className="rs-btn-secondary inline-flex items-center gap-2 self-start rounded-full px-4 py-2 text-xs font-semibold"
            >
              <AlertOctagon className="h-3.5 w-3.5 text-[#FF6B7A]" />
              <span>Test Fault Statements</span>
            </button>
          </div>
        </header>

        {/* Privacy & Demo Banner */}
        <div
          className="rs-card flex items-start gap-3 rounded-2xl p-4 text-xs sm:text-sm"
          style={{ borderColor: tokens.accentAqua }}
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#38E8D8]" />
          <div style={{ color: tokens.textSecondary }}>
            <strong style={{ color: tokens.textPrimary }}>Demo &amp; Privacy Notice:</strong> This
            registration saves only to your local browser session for demonstration. No health or
            personal data is sent to an external server. {MEDICAL_SCREENING_NOTICE}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Registration Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rs-card rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* NAME */}
              <div className="sm:col-span-2">
                <label htmlFor="reg-name" className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: tokens.textPrimary }}>
                  NAME : *
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={draft.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Enter your full name"
                  className="rs-input"
                />
                {renderFieldFault('name')}
              </div>

              {/* AGE */}
              <div>
                <label htmlFor="reg-age" className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: tokens.textPrimary }}>
                  AGE : *
                </label>
                <input
                  id="reg-age"
                  type="number"
                  min={1}
                  max={120}
                  required
                  value={draft.age}
                  onChange={(e) => updateField('age', e.target.value)}
                  placeholder="18 to 65"
                  className="rs-input"
                />
                <span className="mt-1 block text-[11px]" style={{ color: tokens.textMuted }}>
                  Required: 18 to 65 years
                </span>
                {renderFieldFault('age')}
              </div>

              {/* GENDER */}
              <div>
                <label htmlFor="reg-gender" className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: tokens.textPrimary }}>
                  GENDER : *
                </label>
                <select
                  id="reg-gender"
                  required
                  value={draft.gender}
                  onChange={(e) => updateField('gender', e.target.value as DonorGender | '')}
                  className="rs-input"
                >
                  <option value="">Select gender</option>
                  <option value="boy_man">Boy / Man</option>
                  <option value="girl_woman">Girl / Woman</option>
                  <option value="other">Other / Prefer not to say</option>
                </select>
                {renderFieldFault('gender')}
              </div>

              {/* WEIGHT (kg) */}
              <div>
                <label htmlFor="reg-weight" className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: tokens.textPrimary }}>
                  WEIGHT ( kg ) : *
                </label>
                <input
                  id="reg-weight"
                  type="number"
                  min={1}
                  max={250}
                  step="0.5"
                  required
                  value={draft.weightKg}
                  onChange={(e) => updateField('weightKg', e.target.value)}
                  placeholder="At least 45 kg"
                  className="rs-input"
                />
                <span className="mt-1 block text-[11px]" style={{ color: tokens.textMuted }}>
                  Minimum 45 kg (some centres ask for 50 kg)
                </span>
                {renderFieldFault('weightKg')}
              </div>

              {/* BLOOD GROUP Dropdown */}
              <div>
                <label htmlFor="reg-blood-group" className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: tokens.textPrimary }}>
                  BLOOD GROUP : *
                </label>
                <select
                  id="reg-blood-group"
                  required
                  value={draft.bloodGroup}
                  onChange={(e) => updateField('bloodGroup', e.target.value as RegistrationDraft['bloodGroup'])}
                  className="rs-input font-mono-tech font-bold"
                >
                  <option value="">Choose blood group</option>
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </select>
                {renderFieldFault('bloodGroup')}
              </div>

              {/* ADDRESS */}
              <div className="sm:col-span-2">
                <label htmlFor="reg-address" className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: tokens.textPrimary }}>
                  ADDRESS : *
                </label>
                <input
                  id="reg-address"
                  type="text"
                  required
                  value={draft.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="Street, area, or locality"
                  className="rs-input"
                />
                {renderFieldFault('address')}
              </div>

              {/* CITY */}
              <div>
                <label htmlFor="reg-city" className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: tokens.textPrimary }}>
                  CITY : *
                </label>
                <input
                  id="reg-city"
                  type="text"
                  required
                  value={draft.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="e.g. Chennai, Bengaluru"
                  className="rs-input"
                />
                {renderFieldFault('city')}
              </div>

              {/* Demo Email (optional for demo re-login) */}
              <div>
                <label htmlFor="reg-email" className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: tokens.textPrimary }}>
                  Demo Sign-In Email (Optional)
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={draft.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="name@example.com"
                  className="rs-input"
                />
              </div>

              {/* Phone Number */}
              <div>
                <label htmlFor="reg-phone-number" className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: tokens.textPrimary }}>
                  PHONE NUMBER : *
                </label>
                <input
                  id="reg-phone-number"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  value={draft.phoneNumber}
                  onChange={(e) => updateField('phoneNumber', e.target.value)}
                  placeholder="e.g. +91 98765 43210"
                  className="rs-input"
                />
                {renderFieldFault('phoneNumber')}
              </div>
            </div>

            {/* LAST DONATED (optional) : YES OR NO */}
            <fieldset className="rounded-2xl p-4 space-y-3" style={{ border: `1px solid ${tokens.borderSubtle}` }}>
              <legend className="px-2 text-xs font-bold uppercase tracking-wider" style={{ color: tokens.accentCoral }}>
                Last Donated (Optional) : YES or NO
              </legend>
              <div className="flex flex-wrap gap-3">
                {(['NO', 'YES'] as LastDonatedChoice[]).map((choice) => {
                  const selected = draft.lastDonated === choice;
                  return (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => {
                        updateField('lastDonated', choice);
                        if (choice === 'NO') updateField('donatedWithinCooldown', false);
                      }}
                      aria-pressed={selected}
                      className="rounded-xl px-5 py-2 text-xs font-bold tracking-wider transition-all"
                      style={{
                        background: selected ? '#D4193C' : 'rgba(255,255,255,0.05)',
                        border: `1px solid ${selected ? '#FF6B7A' : tokens.borderSubtle}`,
                        color: selected ? '#FFE7EA' : tokens.textSecondary,
                      }}
                    >
                      {choice}
                    </button>
                  );
                })}
              </div>

              {draft.lastDonated === 'YES' && (
                <label className="flex items-start gap-2.5 pt-2 text-xs cursor-pointer" style={{ color: tokens.textSecondary }}>
                  <input
                    type="checkbox"
                    checked={draft.donatedWithinCooldown}
                    onChange={(e) => updateField('donatedWithinCooldown', e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#D4193C]"
                  />
                  <span>
                    My last donation was within the last{' '}
                    <strong>
                      {draft.gender === 'girl_woman' ? '4 months (120 days)' : '3 months (90 days)'}
                    </strong>
                    .
                  </span>
                </label>
              )}
            </fieldset>

            {/* Health & Required Eligibility Checkboxes */}
            <fieldset className="rounded-2xl p-4 space-y-3" style={{ border: `1px solid ${tokens.borderSubtle}` }}>
              <legend className="px-2 text-xs font-bold uppercase tracking-wider" style={{ color: tokens.accentAqua }}>
                Health &amp; Required Eligibility Checks
              </legend>

              <label className="flex items-start gap-2.5 text-xs sm:text-sm cursor-pointer" style={{ color: tokens.textSecondary }}>
                <input
                  type="checkbox"
                  checked={draft.feelingWellToday}
                  onChange={(e) => updateField('feelingWellToday', e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#D4193C]"
                />
                <span>
                  I feel well today, with no fever, cold, or infection, and I am not currently on an
                  unfinished antibiotic course.
                </span>
              </label>

              <label className="flex items-start gap-2.5 text-xs sm:text-sm cursor-pointer" style={{ color: tokens.textSecondary }}>
                <input
                  type="checkbox"
                  checked={draft.noAlcohol24h}
                  onChange={(e) => updateField('noAlcohol24h', e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#D4193C]"
                />
                <span>I have had no alcohol in the last 24 hours.</span>
              </label>

              <label className="flex items-start gap-2.5 text-xs sm:text-sm cursor-pointer" style={{ color: tokens.textSecondary }}>
                <input
                  type="checkbox"
                  checked={draft.noTemporaryDeferrals}
                  onChange={(e) => updateField('noTemporaryDeferrals', e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#D4193C]"
                />
                <span>
                  I am not currently in a temporary deferral window (pregnancy, breastfeeding or
                  within 1 year after delivery, recent tattoo/piercing/acupuncture 6–12 months, or
                  recent major surgery).
                </span>
              </label>

              <label className="flex items-start gap-2.5 text-xs sm:text-sm cursor-pointer" style={{ color: tokens.textSecondary }}>
                <input
                  type="checkbox"
                  checked={draft.noPermanentDeferrals}
                  onChange={(e) => updateField('noPermanentDeferrals', e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#D4193C]"
                />
                <span>
                  I have none of the permanent deferral conditions listed in Rules &amp; Informations
                  (HIV, hepatitis B or C, serious heart/kidney/liver/blood disorders, or restricted
                  cancer history).
                </span>
              </label>
            </fieldset>

            {/* Final Submit Action */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <button
                type="submit"
                disabled={submitting || successDone}
                className="rs-btn-primary inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold tracking-wide disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Creating Demo Bridge Profile...</span>
                  </>
                ) : successDone ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-[#38E8D8]" />
                    <span>Registered! Opening Dashboard...</span>
                  </>
                ) : (
                  <>
                    <Droplets className="h-4 w-4" />
                    <span>Final Submit &amp; Open Dashboard</span>
                  </>
                )}
              </button>

              <p className="text-xs" style={{ color: tokens.textMuted }}>
                Already have a demo profile?{' '}
                <Link to="/login" className="font-semibold underline text-[#FF6B7A]">
                  Demo Login
                </Link>
              </p>
            </div>
          </form>

          {/* Right Column: Live Fault Statements & Eligibility Diagnostics */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="rs-card-elevated rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold" style={{ color: tokens.textPrimary }}>
                  Fault Statements &amp; Eligibility Check
                </h2>
                <span
                  className="rounded-full px-2.5 py-0.5 font-mono-tech text-[11px] font-bold"
                  style={{
                    background:
                      visibleFaults.length === 0 && evaluation.isEligible
                        ? 'rgba(56, 232, 216, 0.16)'
                        : 'rgba(212, 25, 60, 0.25)',
                    color:
                      visibleFaults.length === 0 && evaluation.isEligible
                        ? '#38E8D8'
                        : '#FF6B7A',
                  }}
                >
                  {visibleFaults.length === 0 && evaluation.isEligible
                    ? 'ELIGIBLE'
                    : `${visibleFaults.length} FAULT${visibleFaults.length === 1 ? '' : 'S'}`}
                </span>
              </div>

              {visibleFaults.length > 0 ? (
                <div className="space-y-3" role="alert" aria-live="polite">
                  {visibleFaults.map((fault, index) => (
                    <motion.div
                      key={`${fault.field}-${index}`}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="rounded-2xl p-3.5"
                      style={{
                        background: 'rgba(212, 25, 60, 0.18)',
                        border: '1px solid rgba(255, 107, 122, 0.5)',
                      }}
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B7A]" />
                        <div>
                          <div className="text-xs font-bold text-[#FFE7EA]">{fault.title}</div>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#F8C5CC]">
                            {fault.message}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div
                  className="rounded-2xl p-4 flex items-start gap-2.5"
                  style={{
                    background: 'rgba(56, 232, 216, 0.1)',
                    border: '1px solid rgba(56, 232, 216, 0.3)',
                  }}
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38E8D8]" />
                  <p className="text-xs leading-relaxed" style={{ color: tokens.textSecondary }}>
                    {evaluation.isEligible
                      ? 'All entered age, weight, health, and required fields pass initial demo checks. Click Final Submit to open your Donor Dashboard.'
                      : 'No age, weight, or health faults detected so far. Complete all required fields and click Final Submit.'}
                  </p>
                </div>
              )}

              {/* Advisory Reminders from Blood.txt */}
              <div className="pt-2 border-t space-y-2" style={{ borderColor: tokens.borderSubtle }}>
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider" style={{ color: tokens.accentCoral }}>
                  <Info className="h-3.5 w-3.5" />
                  <span>Screening Advisories</span>
                </div>
                {evaluation.advisories.map((adv) => (
                  <p key={adv} className="text-xs leading-relaxed" style={{ color: tokens.textMuted }}>
                    • {adv}
                  </p>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </PageTransition>
  );
};
