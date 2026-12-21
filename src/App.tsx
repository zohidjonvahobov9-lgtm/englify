import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorks } from './components/HowItWorks';
import { LearningDashboard } from './components/LearningDashboard';
import { StatsSection } from './components/StatsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { AuthModal, FeaturePreviewModal } from './components/AuthModal';
import type { FeatureItem, PricingPlan } from './data/englifyData';

export default function App() {
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  const [selectedPlan, setSelectedPlan] = useState<{
    plan: PricingPlan;
    billing: 'monthly' | 'annual';
  } | null>(null);
  const [previewFeature, setPreviewFeature] = useState<FeatureItem | null>(null);

  const openAuth = (mode: 'login' | 'signup') => {
    setSelectedPlan(null);
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const handleSelectPlan = (plan: PricingPlan, billing: 'monthly' | 'annual') => {
    setSelectedPlan({ plan, billing });
    setAuthMode('signup');
    setAuthOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#17152B]">
        <Navbar onOpenAuth={openAuth} />

        <main className="flex-1">
          <Hero onStartLearning={() => openAuth('signup')} />
          <FeaturesSection onSelectFeature={(feature) => setPreviewFeature(feature)} />
          <HowItWorks />
          <LearningDashboard />
          <StatsSection />
          <TestimonialsSection />
          <PricingSection onSelectPlan={handleSelectPlan} />
          <FaqSection />
          <FinalCta onStartFree={() => openAuth('signup')} />
        </main>

        <Footer onOpenAuth={openAuth} />

        <AuthModal
          open={authOpen}
          mode={authMode}
          selectedPlan={selectedPlan}
          onClose={() => setAuthOpen(false)}
          onSwitchMode={(mode) => setAuthMode(mode)}
        />

        <FeaturePreviewModal
          feature={previewFeature}
          onClose={() => setPreviewFeature(null)}
          onStartLearning={() => openAuth('signup')}
        />
      </div>
    </MotionConfig>
  );
}
