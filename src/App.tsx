import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FlavorProfile from './components/FlavorProfile';
import VesselSelection from './components/VesselSelection';
import DesignStudio from './components/DesignStudio';
import type { FlavorProfile as FlavorProfileType, VesselSelection as VesselSelectionType, DesignCustomization } from './types';

type Step = 'hero' | 'flavor' | 'vessel' | 'design' | 'complete';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('hero');
  const [flavorProfile, setFlavorProfile] = useState<FlavorProfileType | null>(null);
  const [vesselSelection, setVesselSelection] = useState<VesselSelectionType | null>(null);
  const [designCustomization, setDesignCustomization] = useState<DesignCustomization | null>(null);

  const handleStartJourney = () => {
    setCurrentStep('flavor');
  };

  const handleFlavorComplete = (profile: FlavorProfileType) => {
    setFlavorProfile(profile);
    setCurrentStep('vessel');
  };

  const handleVesselComplete = (selection: VesselSelectionType) => {
    setVesselSelection(selection);
    setCurrentStep('design');
  };

  const handleDesignComplete = (design: DesignCustomization) => {
    setDesignCustomization(design);
    setCurrentStep('complete');
  };

  const handleBack = () => {
    if (currentStep === 'vessel') setCurrentStep('flavor');
    else if (currentStep === 'design') setCurrentStep('vessel');
    else if (currentStep === 'complete') setCurrentStep('design');
  };

  return (
    <div className="min-h-screen bg-[#f5f3f0]">
      {currentStep !== 'hero' && <Header currentStep={currentStep} />}

      {currentStep === 'hero' && (
        <Hero onStartJourney={handleStartJourney} />
      )}

      {currentStep === 'flavor' && (
        <FlavorProfile onComplete={handleFlavorComplete} />
      )}

      {currentStep === 'vessel' && (
        <VesselSelection onComplete={handleVesselComplete} onBack={handleBack} />
      )}

      {currentStep === 'design' && (
        <DesignStudio onComplete={handleDesignComplete} onBack={handleBack} />
      )}

      {currentStep === 'complete' && (
        <div className="min-h-screen flex items-center justify-center px-6">
          <div className="max-w-2xl bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="w-20 h-20 bg-[#a67c52] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-4xl font-serif mb-4">Your Bespoke Whisky Journey Begins</h1>
            <p className="text-lg text-gray-600 mb-8">
              Thank you for completing your design brief. Our team will review your preferences and create a personalized whisky experience tailored to your taste.
            </p>
            <div className="bg-[#faf8f6] rounded-lg p-6 text-left mb-8">
              <h3 className="font-semibold mb-4">Your Selections:</h3>
              <div className="space-y-2 text-sm">
                <div><span className="text-gray-600">Flavour Profile:</span> {flavorProfile?.direction.join(', ')}</div>
                <div><span className="text-gray-600">Vessel:</span> {vesselSelection?.type === 'glass' ? 'Glass' : 'Crystal'}</div>
                <div><span className="text-gray-600">Glass Type:</span> {vesselSelection?.glassType}</div>
                <div><span className="text-gray-600">Label Text:</span> {designCustomization?.text}</div>
              </div>
            </div>
            <button
              onClick={() => setCurrentStep('hero')}
              className="bg-[#a67c52] hover:bg-[#8b6644] text-white px-8 py-3 rounded-lg transition-colors font-medium"
            >
              Start New Journey
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
