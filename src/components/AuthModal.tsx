import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { CEFR_LEVELS } from '../data/englifyData';
import type { FeatureItem, PricingPlan } from '../data/englifyData';

interface AuthModalProps {
  open: boolean;
  mode: 'login' | 'signup';
  selectedPlan?: { plan: PricingPlan; billing: 'monthly' | 'annual' } | null;
  onClose: () => void;
  onSwitchMode: (mode: 'login' | 'signup') => void;
}

export function AuthModal({
  open,
  mode,
  selectedPlan,
  onClose,
  onSwitchMode,
}: AuthModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [level, setLevel] = useState('B1');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      setError('');
    }
  }, [open, mode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signup' && fullName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={mode === 'login' ? 'Log in to Englify' : 'Create your Englify account'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#17152B]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md rounded-[26px] bg-white border border-[#E6E0F8] shadow-[0_32px_80px_-20px_rgba(23,21,43,0.45)] p-7 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-xl flex items-center justify-center text-[#5B5875] hover:bg-[#F4F1FF] hover:text-[#17152B] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="py-4 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#F4F1FF] text-[#7655F7] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#17152B]">
                  {mode === 'login' ? 'Welcome back!' : 'Your study space is ready'}
                </h3>
                <p className="text-sm text-[#5B5875] leading-relaxed">
                  {mode === 'login'
                    ? `We sent a quick sign-in link to ${email}. (Frontend demo mode — no backend required.)`
                    : `Thanks${fullName ? `, ${fullName.split(' ')[0]}` : ''}! Your ${
                        selectedPlan ? `${selectedPlan.plan.name} ` : 'FREE '
                      }starter path for level ${level} has been prepared for ${email}.`}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 w-full py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7655F7] to-[#947BFA]"
                >
                  Back to Englify
                </button>
              </div>
            ) : (
              <div>
                <p className="font-display text-xl font-extrabold text-[#17152B] mb-1">
                  <span>Engli</span>
                  <span className="text-[#7655F7]">fy</span>
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#17152B]">
                  {mode === 'login'
                    ? 'Sign in to your account'
                    : selectedPlan
                    ? `Start with ${selectedPlan.plan.name}`
                    : 'Start learning for free'}
                </h3>
                <p className="text-sm text-[#5B5875] mt-1.5">
                  {mode === 'login'
                    ? 'Pick up right where you left off on your streak.'
                    : selectedPlan
                    ? `$${
                        selectedPlan.billing === 'annual'
                          ? selectedPlan.plan.annualPrice
                          : selectedPlan.plan.monthlyPrice
                      }/mo billed ${selectedPlan.billing}.`
                    : 'Create your account in under a minute.'}
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {mode === 'signup' && (
                    <div>
                      <label
                        htmlFor="englify-name"
                        className="block text-xs font-semibold text-[#17152B] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="englify-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full px-4 py-3 rounded-xl border border-[#DFD8F5] text-sm text-[#17152B] placeholder:text-[#9B97B3] focus:outline-none focus:border-[#7655F7] focus:ring-2 focus:ring-[#7655F7]/20"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="englify-email"
                      className="block text-xs font-semibold text-[#17152B] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="englify-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-[#DFD8F5] text-sm text-[#17152B] placeholder:text-[#9B97B3] focus:outline-none focus:border-[#7655F7] focus:ring-2 focus:ring-[#7655F7]/20"
                    />
                  </div>

                  {mode === 'signup' && (
                    <div>
                      <label
                        htmlFor="englify-level"
                        className="block text-xs font-semibold text-[#17152B] mb-1.5"
                      >
                        Current English Level
                      </label>
                      <select
                        id="englify-level"
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#DFD8F5] text-sm text-[#17152B] bg-white focus:outline-none focus:border-[#7655F7] focus:ring-2 focus:ring-[#7655F7]/20"
                      >
                        {CEFR_LEVELS.map((lvl) => (
                          <option key={lvl.code} value={lvl.code}>
                            {lvl.code} — {lvl.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {error && (
                    <p className="text-xs font-medium text-[#C53030]" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7655F7] to-[#947BFA] shadow-[0_12px_24px_-8px_rgba(118,85,247,0.65)] hover:shadow-[0_14px_28px_-8px_rgba(118,85,247,0.8)] transition-all"
                  >
                    {mode === 'login' ? 'Send Sign-In Link' : 'Create Free Account'}
                  </button>
                </form>

                <p className="mt-5 text-center text-xs text-[#5B5875]">
                  {mode === 'login' ? (
                    <>
                      New to Englify?{' '}
                      <button
                        type="button"
                        onClick={() => onSwitchMode('signup')}
                        className="font-semibold text-[#7655F7] hover:underline"
                      >
                        Get Started
                      </button>
                    </>
                  ) : (
                    <>
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => onSwitchMode('login')}
                        className="font-semibold text-[#7655F7] hover:underline"
                      >
                        Login
                      </button>
                    </>
                  )}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface FeaturePreviewModalProps {
  feature: FeatureItem | null;
  onClose: () => void;
  onStartLearning: () => void;
}

export function FeaturePreviewModal({
  feature,
  onClose,
  onStartLearning,
}: FeaturePreviewModalProps) {
  useEffect(() => {
    if (!feature) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [feature, onClose]);

  return (
    <AnimatePresence>
      {feature && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${feature.title} preview`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#17152B]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg rounded-[26px] bg-white border border-[#E6E0F8] shadow-[0_32px_80px_-20px_rgba(23,21,43,0.45)] p-7 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute top-5 right-5 w-9 h-9 rounded-xl flex items-center justify-center text-[#5B5875] hover:bg-[#F4F1FF] hover:text-[#17152B] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-xs font-semibold text-[#7655F7]">
              Feature Preview · {feature.metric}
            </p>
            <h3 className="font-display text-2xl font-bold text-[#17152B] mt-1">
              {feature.title}
            </h3>
            <p className="text-sm text-[#5B5875] mt-2 leading-relaxed">
              {feature.description}
            </p>

            <div className="mt-6 rounded-2xl bg-[#F8F6FF] border border-[#E8E2FC] p-5">
              <p className="text-xs font-semibold text-[#7655F7]">
                {feature.previewPrompt}
              </p>
              <p className="text-sm text-[#17152B] mt-2 leading-relaxed">
                {feature.previewSample}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="text-xs text-[#5B5875]">{feature.highlight}</span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartLearning();
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7655F7] to-[#947BFA] whitespace-nowrap shrink-0"
              >
                Try Free
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
