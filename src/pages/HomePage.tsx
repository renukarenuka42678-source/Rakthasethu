import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_EXACT_COPY } from '../data/bloodGuidance';
import { useTheme } from '../context/ThemeContext';
import { BrandLogo } from '../components/BrandLogo';
import { PageTransition } from '../components/PageTransition';

export const HomePage: React.FC = () => {
  const { tokens } = useTheme();

  return (
    <PageTransition>
      <section
        className="relative flex min-h-[calc(100vh-2rem)] items-center justify-center overflow-hidden px-5 py-16"
        style={{
          background: `radial-gradient(ellipse at 50% 40%, ${tokens.surfaceElevated} 0%, ${tokens.bgBase} 72%)`,
        }}
      >
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute h-[min(80vw,38rem)] w-[min(80vw,38rem)] rounded-full border"
          style={{ borderColor: tokens.borderSubtle, boxShadow: `0 0 100px ${tokens.glowPrimary}` }}
        />
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="relative flex max-w-3xl flex-col items-center text-center"
        >
          <BrandLogo size={320} variant="wordmark" />
          <p
            className="mt-7 text-base font-bold uppercase tracking-[0.28em] sm:text-lg"
            style={{ color: tokens.accentCoral }}
          >
            Welcome to Rakthasethu
          </p>
          <p className="mt-5 text-2xl font-semibold sm:text-3xl" style={{ color: tokens.accentAqua }}>
            {HERO_EXACT_COPY.brandLine}
          </p>
          <h1
            className="mt-3 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
            style={{ color: tokens.textPrimary }}
          >
            {HERO_EXACT_COPY.tagline}
          </h1>
          <p
            className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: tokens.textSecondary }}
          >
            {HERO_EXACT_COPY.summary}
          </p>
          <Link
            to="/guidance"
            className="rs-btn-primary mt-9 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
          >
            Continue to Rules &amp; Information
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </section>
    </PageTransition>
  );
};
