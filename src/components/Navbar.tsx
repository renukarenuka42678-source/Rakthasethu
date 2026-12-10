import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, UserCheck, LogIn } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { BackgroundPicker } from './BackgroundPicker';
import { BrandLogo } from './BrandLogo';

const PRIMARY_NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/guidance', label: 'Guidance' },
  { to: '/compatibility', label: 'Compatibility' },
  { to: '/requests', label: 'Requests' },
  { to: '/contact', label: 'Help' },
];

export const Navbar: React.FC = () => {
  const { tokens } = useTheme();
  const { currentDonor } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-500"
      style={{
        background: tokens.surfaceNav,
        borderColor: tokens.borderSubtle,
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand logo */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 shrink-0"
          aria-label="Rakthasethu — The Blood Bridge Home"
        >
          <BrandLogo size={40} />
          <div className="leading-tight">
            <span
              className="block font-display text-sm sm:text-base font-extrabold tracking-tight"
              style={{ color: tokens.textPrimary }}
            >
              RAKTHASETHU
            </span>
            <span
              className="block text-[10px] font-medium tracking-widest uppercase"
              style={{ color: tokens.accentCoral }}
            >
              The Blood Bridge
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {PRIMARY_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive ? 'font-semibold' : 'opacity-85 hover:opacity-100'
                }`
              }
              style={({ isActive }) => ({
                color: isActive ? '#FFE7EA' : tokens.textSecondary,
                background: isActive
                  ? 'linear-gradient(135deg, rgba(212,25,60,0.85), rgba(143,0,26,0.92))'
                  : 'transparent',
                boxShadow: isActive ? '0 4px 16px rgba(212,25,60,0.35)' : 'none',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls: Background Color Picker + Auth / Register CTAs */}
        <div className="flex items-center gap-2">
          <BackgroundPicker />

          <div className="hidden md:flex items-center gap-2">
            {currentDonor ? (
              <NavLink
                to="/dashboard"
                className="rs-btn-secondary flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
              >
                <UserCheck className="h-3.5 w-3.5 text-[#38E8D8]" />
                <span>Dashboard ({currentDonor.bloodGroup})</span>
              </NavLink>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className="rs-btn-secondary flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>Login</span>
                </NavLink>
                <NavLink
                  to="/register"
                  className="rs-btn-primary rounded-full px-4 py-1.5 text-xs font-bold tracking-wide"
                >
                  Register
                </NavLink>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="rs-btn-secondary flex lg:hidden h-9 w-9 items-center justify-center rounded-full"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="border-t px-4 py-4 lg:hidden"
          style={{
            borderColor: tokens.borderSubtle,
            background: tokens.surfaceElevated,
          }}
        >
          <div className="grid grid-cols-2 gap-2">
            {[
              ...PRIMARY_NAV_LINKS,
              { to: '/register', label: 'Register' },
              { to: '/login', label: 'Login' },
              { to: '/dashboard', label: 'Donor Dashboard' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors"
                style={({ isActive }) => ({
                  background: isActive ? 'rgba(212, 25, 60, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                  border: `1px solid ${isActive ? tokens.accentCoral : tokens.borderSubtle}`,
                  color: tokens.textPrimary,
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          {currentDonor && (
            <div
              className="mt-3 flex items-center justify-between rounded-xl px-3.5 py-2 text-xs"
              style={{
                border: `1px solid ${tokens.borderSubtle}`,
                color: tokens.textSecondary,
              }}
            >
              <span>Demo signed in: {currentDonor.name}</span>
              <span className="font-mono-tech font-bold text-[#FF6B7A]">
                {currentDonor.bloodGroup}
              </span>
            </div>
          )}
        </nav>
      )}
    </header>
  );
};
