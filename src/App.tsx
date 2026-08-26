import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/landing/Navbar';
import { Hero } from './components/landing/Hero';
import { SocialProof } from './components/landing/SocialProof';
import { CreationModesBento } from './components/landing/CreationModesBento';
import { EditorShowcase } from './components/landing/EditorShowcase';
import { HowItWorks } from './components/landing/HowItWorks';
import { FeatureShowcase } from './components/landing/FeatureShowcase';
import { TemplateGallery } from './components/landing/TemplateGallery';
import { AIToolkitNetwork } from './components/landing/AIToolkitNetwork';
import { CollaborationView } from './components/landing/CollaborationView';
import { PricingSection } from './components/landing/PricingSection';
import { FinalCTA } from './components/landing/FinalCTA';
import { Footer } from './components/landing/Footer';
import { StudioLayout } from './components/studio/StudioLayout';
import { Template } from './types';

export function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'studio'>('landing');
  const [activeTemplateTitle, setActiveTemplateTitle] = useState<string | undefined>(undefined);

  const handleOpenStudio = (templateTitle?: string) => {
    setActiveTemplateTitle(templateTitle);
    setCurrentView('studio');
    window.scrollTo(0, 0);
  };

  const handleExitStudio = () => {
    setCurrentView('landing');
  };

  const handleSelectTemplate = (tpl: Template) => {
    handleOpenStudio(tpl.title);
  };

  const handleScrollToTemplates = () => {
    const el = document.getElementById('templates');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-surface-text font-sans selection:bg-violet-100 selection:text-violet-900">
      <AnimatePresence mode="wait">
        {currentView === 'landing' ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col"
          >
            <Navbar
              onOpenStudio={() => handleOpenStudio()}
              onOpenTemplates={handleScrollToTemplates}
            />

            <main>
              <Hero onOpenStudio={() => handleOpenStudio()} />
              <SocialProof />
              <CreationModesBento onOpenStudio={() => handleOpenStudio()} />
              <EditorShowcase onOpenStudio={() => handleOpenStudio()} />
              <HowItWorks />
              <FeatureShowcase onOpenStudio={() => handleOpenStudio()} />
              <TemplateGallery onSelectTemplate={handleSelectTemplate} />
              <AIToolkitNetwork onOpenStudio={() => handleOpenStudio()} />
              <CollaborationView onOpenStudio={() => handleOpenStudio()} />
              <PricingSection onOpenStudio={() => handleOpenStudio()} />
              <FinalCTA onOpenStudio={() => handleOpenStudio()} />
            </main>

            <Footer />
          </motion.div>
        ) : (
          <motion.div
            key="studio"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
          >
            <StudioLayout
              onExitStudio={handleExitStudio}
              initialTemplateTitle={activeTemplateTitle}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
