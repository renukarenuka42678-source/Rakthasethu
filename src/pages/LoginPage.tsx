import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Sparkles, AlertCircle, CheckCircle2, Loader2, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { SAMPLE_DEMO_ACCOUNTS } from '../data/sampleData';
import { PageTransition } from '../components/PageTransition';

export const LoginPage: React.FC = () => {
  const { tokens } = useTheme();
  const { loginDemoDonor, loginWithDemoPreset, registeredDemoAccounts } = useAuth();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!identifier.trim()) {
      setErrorMsg('Please enter your registered phone number, demo name, email, or Demo Donor ID.');
      return;
    }

    setLoading(true);
    window.setTimeout(() => {
      const res = loginDemoDonor(identifier);
      setLoading(false);
      if (!res.ok) {
        setErrorMsg(res.error || 'Demo sign-in failed.');
        return;
      }
      setSuccessMsg(`Signed in as ${res.donor?.name}. Redirecting to Donor Dashboard...`);
      window.setTimeout(() => navigate('/dashboard'), 750);
    }, 500);
  };

  const handleQuickDemo = (id: string) => {
    setErrorMsg(null);
    setLoading(true);
    window.setTimeout(() => {
      const donor = loginWithDemoPreset(id);
      setLoading(false);
      if (donor) {
        setSuccessMsg(`Loaded demo account ${donor.name} (${donor.bloodGroup}).`);
        window.setTimeout(() => navigate('/dashboard'), 600);
      }
    }, 400);
  };

  const accountsToList =
    registeredDemoAccounts.length > 0 ? registeredDemoAccounts.slice(0, 4) : SAMPLE_DEMO_ACCOUNTS;

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <header className="space-y-2 max-w-2xl">
          <span
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono-tech text-xs font-bold uppercase tracking-widest"
            style={{
              background: 'rgba(56, 232, 216, 0.14)',
              border: '1px solid rgba(56, 232, 216, 0.35)',
              color: tokens.accentAqua,
            }}
          >
            <LogIn className="h-3.5 w-3.5" />
            <span>Demo Donor Sign-In · No Real Backend</span>
          </span>
          <h1
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight"
            style={{ color: tokens.textPrimary }}
          >
            Sign In to Your Bridge Profile
          </h1>
          <p className="text-sm sm:text-base" style={{ color: tokens.textSecondary }}>
            Sign in using a profile created on this device, or pick a clearly labeled sample demo
            account below to inspect the Donor Dashboard and patient requests.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-6 rs-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div>
              <label
                htmlFor="login-identifier"
                className="block text-xs font-bold uppercase tracking-wider mb-1.5"
                style={{ color: tokens.textPrimary }}
              >
                Phone Number, Demo Name, Email, or Donor ID *
              </label>
              <input
                id="login-identifier"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter your phone number, email, name, or donor ID"
                className="rs-input"
              />
            </div>

            <div>
              <label
                htmlFor="login-passcode"
                className="block text-xs font-bold uppercase tracking-wider mb-1.5"
                style={{ color: tokens.textPrimary }}
              >
                Demo Passcode (Optional in Demo Mode)
              </label>
              <input
                id="login-passcode"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Any demo passcode"
                className="rs-input"
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl p-3.5 text-xs"
                style={{
                  background: 'rgba(212, 25, 60, 0.2)',
                  border: '1px solid rgba(255, 107, 122, 0.5)',
                  color: '#FFE7EA',
                }}
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B7A]" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-2xl p-3.5 text-xs"
                style={{
                  background: 'rgba(56, 232, 216, 0.14)',
                  border: '1px solid rgba(56, 232, 216, 0.45)',
                  color: tokens.textPrimary,
                }}
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38E8D8]" />
                <span>{successMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="rs-btn-primary w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing into Demo Session...</span>
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  <span>Demo Sign In</span>
                </>
              )}
            </button>

            <p className="text-center text-xs" style={{ color: tokens.textMuted }}>
              New donor?{' '}
              <Link to="/register" className="font-semibold underline text-[#FF6B7A]">
                Register a new demo profile here
              </Link>
            </p>
          </form>

          {/* Instant Demo Accounts */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rs-card-elevated rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF6B7A]">
                <Sparkles className="h-4 w-4" />
                <span>Quick Demo Accounts (Sample Data)</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: tokens.textSecondary }}>
                Click any fictional demo profile below to explore the Donor Dashboard immediately:
              </p>

              <div className="space-y-3">
                {accountsToList.map((acc) => (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => handleQuickDemo(acc.id)}
                    className="w-full flex items-center justify-between gap-3 rounded-2xl p-3.5 text-left transition-all hover:scale-[1.01]"
                    style={{
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: `1px solid ${tokens.borderSubtle}`,
                    }}
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold" style={{ color: tokens.textPrimary }}>
                        {acc.name}
                      </div>
                      <div className="truncate text-xs" style={{ color: tokens.textMuted }}>
                        {acc.city} · {acc.id} · Demo Account
                      </div>
                    </div>
                    <span className="shrink-0 rounded-xl bg-[#D4193C] px-3 py-1 font-mono-tech text-xs font-extrabold text-[#FFE7EA]">
                      {acc.bloodGroup}
                    </span>
                  </button>
                ))}
              </div>

              <div
                className="flex items-start gap-2 rounded-2xl p-3 text-[11px]"
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: `1px solid ${tokens.borderSubtle}`,
                  color: tokens.textMuted,
                }}
              >
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#38E8D8]" />
                <span>
                  Demo accounts exist strictly in browser memory/localStorage and do not represent
                  real donors or live hospital authentication.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
