import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onStartJourney: () => void;
}

export default function Hero({ onStartJourney }: HeroProps) {
  return (
    <div className="bg-[#faf8f6] min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full">
        <div className="bg-white rounded-lg p-12 md:p-16 relative overflow-hidden">
          {/* Background watercolor effect */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4a574] opacity-10 rounded-full blur-3xl -mr-48 -mt-48"></div>
          
          <div className="flex flex-col md:flex-row items-start justify-between gap-12 relative z-10">
            <div className="flex-1">
              <div className="text-xs tracking-[0.2em] uppercase text-gray-500 mb-6 font-sans">BESPOKE WHISKY</div>
              <h1 className="text-5xl md:text-6xl font-sans font-bold mb-6 text-gray-900 leading-tight">
                Discover Your Perfect Pour
              </h1>
              <p className="text-lg text-gray-600 mb-12 font-sans">
                A guided journey to a whisky crafted around your personal taste.
              </p>

              <div className="space-y-10 mb-12">
                <div>
                  <div className="text-4xl font-sans text-[#d4a574] mb-3 font-light">01.</div>
                  <h3 className="text-xl font-sans font-semibold mb-2 text-gray-900">Choose Your Strength:</h3>
                  <p className="text-gray-500 font-sans">Elegant • Rich • Intense</p>
                </div>

                <div>
                  <div className="text-4xl font-sans text-[#d4a574] mb-3 font-light">02.</div>
                  <h3 className="text-xl font-sans font-semibold mb-2 text-gray-900">Flavour Analysis</h3>
                  <p className="text-gray-500 font-sans">Uncover the flavours that shape your unique taste profile.</p>
                </div>

                <div>
                  <div className="text-4xl font-sans text-[#d4a574] mb-3 font-light">03.</div>
                  <h3 className="text-xl font-sans font-semibold mb-2 text-gray-900">Whisky Recommendation</h3>
                  <p className="text-gray-500 font-sans">Pinpoint the whisky that captures your personal flavour profile.</p>
                </div>
              </div>

              <button
                onClick={onStartJourney}
                className="bg-[#8b6644] hover:bg-[#7a5638] text-white px-8 py-4 rounded-lg flex items-center space-x-2 text-base font-medium transition-colors font-sans"
              >
                <span>Start Your Flavour Journey</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 flex justify-end items-center relative">
              {/* Grapes illustration */}
              <svg viewBox="0 0 400 500" className="w-full max-w-md h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Main stem */}
                <path d="M200 50 L200 100" stroke="#2c2c2c" strokeWidth="3" strokeLinecap="round"/>
                <path d="M200 100 Q180 120 160 140" stroke="#2c2c2c" strokeWidth="2" strokeLinecap="round" fill="none"/>
                <path d="M200 100 Q220 120 240 140" stroke="#2c2c2c" strokeWidth="2" strokeLinecap="round" fill="none"/>
                
                {/* Top cluster */}
                <circle cx="180" cy="150" r="18" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="200" cy="140" r="20" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="220" cy="150" r="18" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                
                {/* Middle cluster */}
                <circle cx="160" cy="180" r="16" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="180" cy="175" r="18" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="200" cy="170" r="20" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="220" cy="175" r="18" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="240" cy="180" r="16" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                
                {/* Lower cluster */}
                <circle cx="150" cy="210" r="15" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="170" cy="205" r="17" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="190" cy="200" r="19" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="210" cy="205" r="17" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="230" cy="210" r="15" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="250" cy="215" r="14" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                
                {/* Bottom cluster */}
                <circle cx="160" cy="240" r="14" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="180" cy="235" r="16" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="200" cy="230" r="18" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="220" cy="235" r="16" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                <circle cx="240" cy="240" r="14" stroke="#2c2c2c" strokeWidth="2" fill="none"/>
                
                {/* Connecting stems */}
                <path d="M190 165 Q185 175 180 185" stroke="#2c2c2c" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                <path d="M210 165 Q215 175 220 185" stroke="#2c2c2c" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                <path d="M180 195 Q175 205 170 215" stroke="#2c2c2c" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                <path d="M200 190 Q195 200 190 210" stroke="#2c2c2c" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                <path d="M220 195 Q225 205 230 215" stroke="#2c2c2c" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
