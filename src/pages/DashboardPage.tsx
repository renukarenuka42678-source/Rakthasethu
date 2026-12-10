import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Siren,
  UserCheck,
  LogOut,
  HeartHandshake,
  CheckCircle2,
  ShieldAlert,
  Clock,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { canDonateRedCells } from '../data/compatibility';
import { SAMPLE_EMERGENCY_GROUPS } from '../data/sampleData';
import { formatGenderLabel, getCooldownDays } from '../utils/eligibility';
import { MEDICAL_SCREENING_NOTICE } from '../data/bloodGuidance';
import { PageTransition } from '../components/PageTransition';

export const DashboardPage: React.FC = () => {
  const { tokens } = useTheme();
  const { currentDonor, requests, logoutDemo, loginWithDemoPreset, togglePledgeRequest } = useAuth();
  const [cityFilter, setCityFilter] = useState<string>('ALL');
  const [compatibleOnly, setCompatibleOnly] = useState(false);

  const cities = useMemo(() => {
    const uniq = Array.from(new Set(requests.map((r) => r.city)));
    return ['ALL', ...uniq];
  }, [requests]);

  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      if (cityFilter !== 'ALL' && req.city !== cityFilter) return false;
      if (compatibleOnly && currentDonor) {
        return canDonateRedCells(currentDonor.bloodGroup, req.bloodGroup);
      }
      return true;
    });
  }, [requests, cityFilter, compatibleOnly, currentDonor]);

  if (!currentDonor) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rs-card-elevated rounded-3xl p-8 sm:p-10 text-center space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#D4193C]/20 px-4 py-1.5 font-mono-tech text-xs font-bold uppercase tracking-widest text-[#FF6B7A]">
              <UserCheck className="h-4 w-4" />
              Donor Dashboard (Demo Session Required)
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold" style={{ color: tokens.textPrimary }}>
              Register or Sign In to View Your Donor Dashboard
            </h1>
            <p className="mx-auto max-w-xl text-sm sm:text-base" style={{ color: tokens.textSecondary }}>
              Once you submit the Registration form (or sign in with a Demo Account), your profile
              dashboard, emergency required blood groups, and patient hospital locations appear
              right here.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link to="/register" className="rs-btn-primary rounded-full px-6 py-3 text-sm font-bold">
                Register Here
              </Link>
              <Link to="/login" className="rs-btn-secondary rounded-full px-6 py-3 text-sm font-semibold">
                Demo Sign In
              </Link>
              <button
                type="button"
                onClick={() => loginWithDemoPreset('DEMO-RS-101')}
                className="rs-btn-secondary inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
              >
                <Sparkles className="h-4 w-4 text-[#38E8D8]" />
                <span>Preview Sample Dashboard</span>
              </button>
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  const cooldownDays = getCooldownDays(currentDonor.gender);

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        {/* Top Banner */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#38E8D8]">
              Demo Donor Profile Dashboard · Local Preview
            </span>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold" style={{ color: tokens.textPrimary }}>
              Welcome, {currentDonor.name}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/register"
              className="rs-btn-secondary rounded-full px-4 py-2 text-xs font-semibold"
            >
              Update / New Profile
            </Link>
            <button
              type="button"
              onClick={logoutDemo}
              className="rs-btn-secondary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
            >
              <LogOut className="h-3.5 w-3.5 text-[#FF6B7A]" />
              <span>Sign Out (Demo)</span>
            </button>
          </div>
        </div>

        {/* Profile Summary + Emergency Blood Groups Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Donor Profile Card */}
          <section aria-label="Donor profile" className="lg:col-span-5 rs-card-elevated rounded-3xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-mono-tech text-xs font-semibold" style={{ color: tokens.textMuted }}>
                  ID: {currentDonor.id} · DEMO PROFILE
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold" style={{ color: tokens.textPrimary }}>
                  {currentDonor.name}
                </h2>
                <p className="text-xs mt-0.5 flex items-center gap-1" style={{ color: tokens.textSecondary }}>
                  <MapPin className="h-3.5 w-3.5 text-[#38E8D8]" />
                  {currentDonor.address}, {currentDonor.city}
                </p>
              </div>

              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4193C] to-[#8F001A] border border-[#FF6B7A]/50 shadow-lg">
                <span className="font-mono-tech text-2xl font-extrabold text-[#FFE7EA]">
                  {currentDonor.bloodGroup}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-[#FFE7EA]/80">Group</span>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${tokens.borderSubtle}` }}>
                <dt style={{ color: tokens.textMuted }}>Age &amp; Weight</dt>
                <dd className="mt-0.5 font-semibold text-sm" style={{ color: tokens.textPrimary }}>
                  {currentDonor.age} yrs · {currentDonor.weightKg} kg
                </dd>
              </div>
              <div className="rounded-2xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${tokens.borderSubtle}` }}>
                <dt style={{ color: tokens.textMuted }}>Gender</dt>
                <dd className="mt-0.5 font-semibold text-sm" style={{ color: tokens.textPrimary }}>
                  {formatGenderLabel(currentDonor.gender)}
                </dd>
              </div>
              <div className="rounded-2xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${tokens.borderSubtle}` }}>
                <dt style={{ color: tokens.textMuted }}>Last Donated</dt>
                <dd className="mt-0.5 font-semibold text-sm" style={{ color: tokens.textPrimary }}>
                  {currentDonor.lastDonated}
                </dd>
              </div>
              <div className="rounded-2xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${tokens.borderSubtle}` }}>
                <dt style={{ color: tokens.textMuted }}>Recommended Gap</dt>
                <dd className="mt-0.5 font-semibold text-sm flex items-center gap-1 text-[#38E8D8]">
                  <Clock className="h-3.5 w-3.5" />
                  {cooldownDays} days
                </dd>
              </div>
            </dl>

            <div
              className="rounded-2xl p-3.5 text-xs flex items-start gap-2.5"
              style={{
                background: 'rgba(56, 232, 216, 0.08)',
                border: '1px solid rgba(56, 232, 216, 0.25)',
                color: tokens.textSecondary,
              }}
            >
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#38E8D8]" />
              <span>{MEDICAL_SCREENING_NOTICE}</span>
            </div>
          </section>

          {/* Emergency Required Blood Groups Panel */}
          <section aria-label="Emergency required blood groups" className="lg:col-span-7 rs-card rounded-3xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF6B7A]">
                  <Siren className="h-4 w-4" />
                  <span>Emergency Required Blood Groups (Sample Data)</span>
                </div>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold" style={{ color: tokens.textPrimary }}>
                  Priority Reserve Alerts &amp; Patient Locations
                </h2>
              </div>
              <Link
                to="/compatibility"
                className="text-xs font-semibold inline-flex items-center gap-1 text-[#38E8D8] hover:underline"
              >
                Check compatibility matrix
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {SAMPLE_EMERGENCY_GROUPS.map((item) => {
                const isCompatible = canDonateRedCells(currentDonor.bloodGroup, item.bloodGroup);
                return (
                  <div
                    key={item.bloodGroup}
                    className="rounded-2xl p-4 space-y-2.5"
                    style={{
                      background: isCompatible
                        ? 'rgba(56, 232, 216, 0.1)'
                        : 'rgba(255, 255, 255, 0.04)',
                      border: `1px solid ${
                        isCompatible ? 'rgba(56, 232, 216, 0.48)' : tokens.borderSubtle
                      }`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tech text-2xl font-extrabold text-[#FF6B7A]">
                          {item.bloodGroup}
                        </span>
                        <span className="text-xs font-semibold" style={{ color: tokens.textPrimary }}>
                          {item.unitsRequested} units (Sample)
                        </span>
                      </div>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase"
                        style={{
                          background: isCompatible
                            ? 'rgba(56, 232, 216, 0.2)'
                            : 'rgba(212, 25, 60, 0.25)',
                          color: isCompatible ? '#38E8D8' : '#FFE7EA',
                        }}
                      >
                        {isCompatible ? 'You Match' : item.urgency}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: tokens.textSecondary }}>
                      {item.note}
                    </p>
                    <div className="space-y-1 pt-1">
                      {item.activeLocations.map((loc) => (
                        <div key={loc} className="flex items-center gap-1.5 text-[11px]" style={{ color: tokens.textMuted }}>
                          <MapPin className="h-3 w-3 shrink-0 text-[#FF6B7A]" />
                          <span>{loc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Patient Locations Bridge Radar (Sample Locations) */}
        <section aria-label="Locations of patients needing blood" className="rs-card rounded-3xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#38E8D8]">
                Location of Patients · Sample Regional Bridge
              </span>
              <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold" style={{ color: tokens.textPrimary }}>
                Active Sample Patient &amp; Hospital Locations
              </h2>
            </div>
            <span className="font-mono-tech text-xs" style={{ color: tokens.textMuted }}>
              Tap a city pill to filter cases below
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {requests.map((req) => {
              const selected = cityFilter === req.city;
              return (
                <button
                  key={`loc-${req.id}`}
                  type="button"
                  onClick={() => setCityFilter(selected ? 'ALL' : req.city)}
                  className="flex items-center justify-between gap-3 rounded-2xl p-3.5 text-left"
                  style={{
                    background: selected ? 'rgba(212, 25, 60, 0.25)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${selected ? '#38E8D8' : tokens.borderSubtle}`,
                  }}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: tokens.textPrimary }}>
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#38E8D8]" />
                      <span className="truncate">{req.city} · {req.location}</span>
                    </div>
                    <div className="mt-0.5 truncate text-[11px]" style={{ color: tokens.textMuted }}>
                      {req.hospitalName}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg bg-[#D4193C] px-2.5 py-1 font-mono-tech text-xs font-extrabold text-[#FFE7EA]">
                    {req.bloodGroup}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Patient Requests & Locations List */}
        <section aria-label="Sample patient blood requests and locations" className="space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#FF6B7A]">
                Patient Requests &amp; Locations · Sample Data
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold" style={{ color: tokens.textPrimary }}>
                Active Sample Patient Cases
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Filter patient requests by city"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="rs-input !w-auto py-2 px-3.5 text-xs font-semibold"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c === 'ALL' ? 'All Patient Cities' : c}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setCompatibleOnly((v) => !v)}
                aria-pressed={compatibleOnly}
                className="rs-btn-secondary rounded-full px-4 py-2 text-xs font-semibold"
                style={{
                  borderColor: compatibleOnly ? tokens.accentAqua : tokens.borderStrong,
                  color: compatibleOnly ? tokens.accentAqua : tokens.textPrimary,
                }}
              >
                {compatibleOnly
                  ? `Showing Compatible With ${currentDonor.bloodGroup}`
                  : `Filter Compatible With ${currentDonor.bloodGroup}`}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredRequests.map((req) => {
              const compatible = canDonateRedCells(currentDonor.bloodGroup, req.bloodGroup);
              const pledged = currentDonor.pledgedRequestIds.includes(req.id);
              return (
                <article key={req.id} className="rs-card rounded-3xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                          style={{
                            background:
                              req.urgency === 'Critical'
                                ? 'rgba(212, 25, 60, 0.3)'
                                : 'rgba(192, 132, 252, 0.2)',
                            color: req.urgency === 'Critical' ? '#FFE7EA' : tokens.accentViolet,
                          }}
                        >
                          {req.urgency} · Sample Case
                        </span>
                        <h3 className="mt-2 font-display text-lg font-bold" style={{ color: tokens.textPrimary }}>
                          {req.patientLabel}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-xl bg-[#D4193C] px-3 py-1.5 font-mono-tech text-lg font-extrabold text-[#FFE7EA]">
                        {req.bloodGroup}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs" style={{ color: tokens.textSecondary }}>
                      <div className="font-semibold" style={{ color: tokens.textPrimary }}>
                        {req.hospitalName}
                      </div>
                      <div className="flex items-start gap-1.5">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38E8D8]" />
                        <span>
                          <strong>Patient Location:</strong> {req.location}, {req.city}
                        </span>
                      </div>
                      <div>
                        <strong>Units Needed:</strong> {req.unitsNeeded} units · {req.department}
                      </div>
                      <div style={{ color: tokens.textMuted }}>{req.notes}</div>
                    </div>
                  </div>

                  <div className="pt-3 border-t flex items-center justify-between gap-2" style={{ borderColor: tokens.borderSubtle }}>
                    <span
                      className="text-[11px] font-semibold"
                      style={{ color: compatible ? tokens.accentAqua : tokens.textMuted }}
                    >
                      {compatible
                        ? `Your ${currentDonor.bloodGroup} matches`
                        : `Not RBC match for ${currentDonor.bloodGroup}`}
                    </span>

                    <button
                      type="button"
                      onClick={() => togglePledgeRequest(req.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                        pledged ? 'rs-btn-secondary' : 'rs-btn-primary'
                      }`}
                    >
                      {pledged ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#38E8D8]" />
                          <span>Demo Pledged</span>
                        </>
                      ) : (
                        <>
                          <HeartHandshake className="h-3.5 w-3.5" />
                          <span>Pledge (Demo)</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </PageTransition>
  );
};
