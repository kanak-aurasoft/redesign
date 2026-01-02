import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onStartJourney: () => void;
}

export default function Hero({ onStartJourney }: HeroProps) {
  return (
    <div className="bg-[#f5f3f0] min-h-[80vh] flex items-center justify-center px-6">
      <div className="max-w-6xl w-full">
        <div className="bg-white rounded-2xl shadow-lg p-12 md:p-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1">
              <div className="text-sm tracking-widest text-gray-600 mb-6">BESPOKE WHISKY</div>
              <h1 className="text-4xl md:text-5xl font-serif mb-6 text-gray-900 leading-tight">
                Discover Your Perfect Pour
              </h1>
              <p className="text-lg text-gray-600 mb-12">
                A guided journey to a whisky crafted around your personal taste.
              </p>

              <div className="space-y-8 mb-12">
                <div>
                  <div className="text-3xl font-serif text-gray-400 mb-2">01.</div>
                  <h3 className="text-xl font-semibold mb-2">Choose Your Strength</h3>
                  <p className="text-gray-600">Elegant • Rich • Intense</p>
                </div>

                <div>
                  <div className="text-3xl font-serif text-gray-400 mb-2">02.</div>
                  <h3 className="text-xl font-semibold mb-2">Flavour Analysis</h3>
                  <p className="text-gray-600">Uncover the flavours that shape your unique taste profile.</p>
                </div>

                <div>
                  <div className="text-3xl font-serif text-gray-400 mb-2">03.</div>
                  <h3 className="text-xl font-semibold mb-2">Whisky Recommendation</h3>
                  <p className="text-gray-600">Pinpoint the whisky that captures your personal flavour profile.</p>
                </div>
              </div>

              <button
                onClick={onStartJourney}
                className="bg-[#a67c52] hover:bg-[#8b6644] text-white px-8 py-4 rounded-lg flex items-center space-x-2 text-lg font-medium transition-colors"
              >
                <span>Start Your Flavour Journey</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 flex justify-center">
              <svg viewBox="0 0 300 400" className="w-full max-w-md" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="150" cy="100" r="35" stroke="#d4a574" strokeWidth="2" fill="none"/>
                <circle cx="120" cy="140" r="30" stroke="#d4a574" strokeWidth="2" fill="none"/>
                <circle cx="180" cy="140" r="30" stroke="#d4a574" strokeWidth="2" fill="none"/>
                <circle cx="100" cy="180" r="28" stroke="#d4a574" strokeWidth="2" fill="none"/>
                <circle cx="150" cy="180" r="28" stroke="#d4a574" strokeWidth="2" fill="none"/>
                <circle cx="200" cy="180" r="28" stroke="#d4a574" strokeWidth="2" fill="none"/>
                <circle cx="130" cy="220" r="26" stroke="#d4a574" strokeWidth="2" fill="none"/>
                <circle cx="170" cy="220" r="26" stroke="#d4a574" strokeWidth="2" fill="none"/>
                <circle cx="150" cy="260" r="40" stroke="#d4a574" strokeWidth="2" fill="none"/>
                <line x1="150" y1="40" x2="150" y2="20" stroke="#d4a574" strokeWidth="2"/>
                <circle cx="150" cy="10" r="8" fill="#f5dac4"/>
                <ellipse cx="80" cy="320" rx="50" ry="20" fill="#f5dac4" opacity="0.3"/>
                <ellipse cx="220" cy="300" rx="60" ry="25" fill="#f5dac4" opacity="0.3"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
