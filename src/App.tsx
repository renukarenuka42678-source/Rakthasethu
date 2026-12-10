import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { BackgroundGlow } from './components/BackgroundGlow';
import { CursorEffects } from './components/CursorEffects';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { GuidancePage } from './pages/GuidancePage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { CompatibilityPage } from './pages/CompatibilityPage';
import { RequestsPage } from './pages/RequestsPage';
import { ContactPage } from './pages/ContactPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/guidance" element={<GuidancePage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/compatibility" element={<CompatibilityPage />} />
        <Route path="/requests" element={<RequestsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

const AppLayout: React.FC = () => {
  const { pathname } = useLocation();
  const isWelcomePage = pathname === '/';

  return (
    <>
      <ScrollToTop />
      <BackgroundGlow />
      <CursorEffects />
      <div className="relative flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#D4193C] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        {!isWelcomePage && <Navbar />}
        <main id="main-content" className="flex-1">
          <AnimatedRoutes />
        </main>
        {!isWelcomePage && <Footer />}
      </div>
    </>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MotionConfig reducedMotion="user">
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <AppLayout />
          </BrowserRouter>
        </MotionConfig>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
