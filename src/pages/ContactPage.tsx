import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HelpCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  PhoneCall,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { MEDICAL_SCREENING_NOTICE } from '../data/bloodGuidance';
import { PageTransition } from '../components/PageTransition';

const FAQ_ITEMS = [
  {
    q: 'Are the hospital requests and donor accounts on Rakthasethu real?',
    a: 'No. This website is an educational and demo front-end experience. All patient requests, hospitals, emergency blood group counts, and demo donor accounts are sample data stored locally in your browser.',
  },
  {
    q: 'Who decides whether I am medically eligible to donate on donation day?',
    a: 'Hospital and blood bank medical staff always make the final donation screening decision after checking your temperature, pulse, blood pressure, hemoglobin (finger-prick test of at least 12.5 g/dL), and full health history.',
  },
  {
    q: 'Can girls / women donate during periods or while taking iron-rich diets?',
    a: 'Per the preserved guidance in Rules & Informations, donation during periods is allowed if you feel well and hemoglobin is adequate (at least 12.5 g/dL); many centres advise waiting if you have heavy bleeding or weakness. Eating iron-rich food like leafy greens, dates, lentils, and jaggery helps support healthy levels.',
  },
  {
    q: 'How is my privacy protected when using the demo registration form?',
    a: 'Nothing leaves your browser. Form inputs stay strictly on your device in session/local storage so you can safely explore the Donor Dashboard, fault checks, and compatibility tools.',
  },
];

export const ContactPage: React.FC = () => {
  const { tokens } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Community Blood Drive Support');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and message before submitting.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }
    setSent(true);
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <header className="max-w-3xl space-y-2">
          <span
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono-tech text-xs font-bold uppercase tracking-widest"
            style={{
              background: 'rgba(192, 132, 252, 0.16)',
              border: '1px solid rgba(192, 132, 252, 0.38)',
              color: tokens.accentViolet,
            }}
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Contact, Community Drives &amp; Help</span>
          </span>
          <h1
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight"
            style={{ color: tokens.textPrimary }}
          >
            Help &amp; Societal Support Desk
          </h1>
          <p className="text-sm sm:text-base" style={{ color: tokens.textSecondary }}>
            Questions about eligibility rules, organizing a campus or rural awareness drive, or
            navigating the blood bridge? Read our verified FAQ or send a demo inquiry.
          </p>
        </header>

        {/* Emergency & Screening Guidance Card */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rs-card-elevated rounded-3xl p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF6B7A]">
              <PhoneCall className="h-4 w-4" />
              <span>Real-World Medical Emergencies</span>
            </div>
            <h2 className="font-display text-xl font-bold" style={{ color: tokens.textPrimary }}>
              Need Blood Urgently in Real Life?
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: tokens.textSecondary }}>
              Rakthasethu is an educational demo application and does not dispatch ambulances or
              live hospital units. In a real emergency, contact the hospital blood bank directly or
              dial your regional national blood helpline / emergency medical services immediately.
            </p>
          </div>

          <div className="rs-card-elevated rounded-3xl p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#38E8D8]">
              <ShieldCheck className="h-4 w-4" />
              <span>Clinical Screening Authority</span>
            </div>
            <h2 className="font-display text-xl font-bold" style={{ color: tokens.textPrimary }}>
              Hospital Staff Make the Final Call
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: tokens.textSecondary }}>
              {MEDICAL_SCREENING_NOTICE}{' '}
              <Link to="/guidance" className="underline text-[#38E8D8]">
                Review full Rules &amp; Informations
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Demo Help Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-6 rs-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div>
              <h2 className="font-display text-2xl font-bold" style={{ color: tokens.textPrimary }}>
                Send a Demo Support Message
              </h2>
              <p className="mt-1 text-xs" style={{ color: tokens.textMuted }}>
                Demo contact form — simulates confirmation locally without transmitting external data.
              </p>
            </div>

            <div>
              <label htmlFor="help-name" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Your Name *
              </label>
              <input
                id="help-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="rs-input"
              />
            </div>

            <div>
              <label htmlFor="help-email" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Email Address *
              </label>
              <input
                id="help-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="rs-input"
              />
            </div>

            <div>
              <label htmlFor="help-topic" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Perspective / Topic
              </label>
              <select
                id="help-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="rs-input"
              >
                <option>Community Blood Drive Support</option>
                <option>Eligibility &amp; Deferral Clarification</option>
                <option>Women’s Iron Nutrition &amp; Campus Awareness</option>
                <option>Rural / District Hospital Bridge Inquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="help-message" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Message *
              </label>
              <textarea
                id="help-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help?"
                className="rs-input"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-2xl p-3 text-xs"
                style={{
                  background: 'rgba(212, 25, 60, 0.2)',
                  border: '1px solid rgba(255, 107, 122, 0.5)',
                  color: '#FFE7EA',
                }}
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B7A]" />
                <span>{error}</span>
              </div>
            )}

            {sent && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-2xl p-3.5 text-xs"
                style={{
                  background: 'rgba(56, 232, 216, 0.14)',
                  border: '1px solid rgba(56, 232, 216, 0.45)',
                  color: tokens.textPrimary,
                }}
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38E8D8]" />
                <span>
                  Demo message recorded locally! Thank you for reaching out about{' '}
                  <strong>{topic}</strong>.
                </span>
              </div>
            )}

            <button
              type="submit"
              className="rs-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
            >
              <Send className="h-4 w-4" />
              <span>Submit Demo Message</span>
            </button>
          </form>

          {/* FAQ Accordion */}
          <div className="lg:col-span-6 space-y-3">
            <h2 className="font-display text-2xl font-bold mb-4" style={{ color: tokens.textPrimary }}>
              Frequently Asked Questions
            </h2>
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="rs-card rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left"
                  >
                    <span className="font-display text-sm sm:text-base font-bold" style={{ color: tokens.textPrimary }}>
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#38E8D8]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm leading-relaxed"
                      style={{ color: tokens.textSecondary }}
                    >
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
