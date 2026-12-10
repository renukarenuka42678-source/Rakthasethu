import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { HERO_EXACT_COPY } from '../data/bloodGuidance';
import { useTheme } from '../context/ThemeContext';
import { BrandLogo } from './BrandLogo';

const INTRO_SEEN_KEY = 'rakthasethu_intro_seen_session';

interface WelcomeIntroProps {
  forceShow?: boolean;
  onDismiss?: () => void;
}

/**
 * Brief, accessible UI entrance animation displaying `[ WELCOME TO RAKTHASETHU ]`.
 * Auto-completes quickly, skips immediately when clicked or under prefers-reduced-motion.
 */
export const WelcomeIntro: React.FC<WelcomeIntroProps> = ({ forceShow = false, onDismiss }) => {
  const { reducedMotion, tokens } = useTheme();
  const [visible, setVisible] = useState<boolean>(() => {
    if (forceShow) return true;
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(INTRO_SEEN_KEY);
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (forceShow) setVisible(true);
  }, [forceShow]);

  useEffect(() => {
    if (!visible) return;
    if (reducedMotion) {
      try {
        sessionStorage.setItem(INTRO_SEEN_KEY, '1');
      } catch {
        // ignore
      }
      setVisible(false);
      onDismiss?.();
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(INTRO_SEEN_KEY, '1');
      } catch {
        // ignore
      }
      setVisible(false);
      onDismiss?.();
    }, 2400);

    return () => window.clearTimeout(timer);
  }, [visible, reducedMotion, onDismiss]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // ignore
    }
    setVisible(false);
    onDismiss?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[120] flex items-center justify-center px-6"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${tokens.surfaceElevated} 0%, ${tokens.bgBase} 72%)`,
            color: tokens.textPrimary,
          }}
          role="status"
          aria-live="polite"
        >
          <div className="relative max-w-2xl text-center">
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mb-5 flex justify-center"
            >
              <BrandLogo size={64} />
            </motion.div>
            <motion.div
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: 1.15, opacity: [0, 0.65, 0] }}
              transition={{ duration: 2.0, ease: 'easeOut' }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF6B7A]/50"
            />

            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#FF6B7A]/40 bg-[#540012]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#FFE7EA]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#38E8D8]" />
              <span>{HERO_EXACT_COPY.introBadge}</span>
            </motion.div>

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl"
              style={{ color: tokens.textPrimary }}
            >
              {HERO_EXACT_COPY.brandLine}
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-5 h-[2px] w-64 origin-center rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, transparent, #D4193C, #FF6B7A, #38E8D8, #C084FC, transparent)',
              }}
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="mt-4 text-sm sm:text-base"
              style={{ color: tokens.textSecondary }}
            >
              {HERO_EXACT_COPY.tagline}
            </motion.p>

            <motion.button
              type="button"
              onClick={handleSkip}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mt-7 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition hover:scale-105"
              style={{
                borderColor: tokens.accentCoral,
                backgroundColor: 'rgba(212, 25, 60, 0.25)',
                color: tokens.textPrimary,
              }}
            >
              <span>Enter Rakthasethu</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
