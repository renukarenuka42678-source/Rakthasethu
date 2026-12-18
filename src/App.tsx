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

const SEO_BY_ROUTE: Record<string, { title: string; description: string; index: boolean }> = {
  '/': {
    title: 'Rakthasethu — The Blood Bridge',
    description:
      'Explore blood donation eligibility, blood compatibility, recovery intervals, and guidance with Rakthasethu.',
    index: true,
  },
  '/how-it-works': {
    title: 'How to Donate Blood | Rakthasethu',
    description:
      'Learn the five steps from eligibility checks and registration to screening and healthy recovery.',
    index: true,
  },
  '/guidance': {
    title: 'Blood Donation Rules and Eligibility | Rakthasethu',
    description:
      'Review blood donation age, weight, hemoglobin, deferral, interval, and general safety guidance.',
    index: true,
  },
  '/compatibility': {
    title: 'Blood Group Compatibility | Rakthasethu',
    description:
      'Understand ABO and Rh blood compatibility and find which blood groups can donate or receive.',
    index: true,
  },
  '/contact': {
    title: 'Blood Donation FAQs and Contact | Rakthasethu',
    description:
      'Find answers about eligibility, privacy, blood donation screening, and using Rakthasethu.',
    index: true,
  },
  '/register': {
    title: 'Donor Registration | Rakthasethu',
    description: 'Create a local demo donor profile and check basic blood donation eligibility.',
    index: false,
  },
  '/login': {
    title: 'Donor Login | Rakthasethu',
    description: 'Access the local demo donor account in Rakthasethu.',
    index: false,
  },
  '/dashboard': {
    title: 'Donor Dashboard | Rakthasethu',
    description: 'View the local demo donor profile and donation guidance.',
    index: false,
  },
  '/requests': {
    title: 'Blood Requests | Rakthasethu',
    description: 'Review sample blood request information in the Rakthasethu demo.',
    index: false,
  },
};

const setMeta = (name: string, content: string, property = false) => {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    if (property) element.setAttribute('property', name);
    else element.setAttribute('name', name);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const RouteMetadata: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const seo = SEO_BY_ROUTE[normalizedPath] ?? SEO_BY_ROUTE['/'];
    const baseUrl = 'https://renukarenuka42678-source.github.io/Rakthasethu';
    const canonicalUrl = normalizedPath === '/' ? `${baseUrl}/` : `${baseUrl}${normalizedPath}/`;

    document.title = seo.title;
    setMeta('description', seo.description);
    setMeta('robots', seo.index ? 'index, follow, max-image-preview:large' : 'noindex, follow');
    setMeta('og:title', seo.title, true);
    setMeta('og:description', seo.description, true);
    setMeta('og:url', canonicalUrl, true);
    setMeta('twitter:title', seo.title);
    setMeta('twitter:description', seo.description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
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
      <RouteMetadata />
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
