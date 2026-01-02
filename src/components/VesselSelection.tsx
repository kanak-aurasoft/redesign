import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import type { VesselSelection } from '../types';

interface VesselSelectionProps {
  onComplete: (selection: VesselSelection) => void;
  onBack: () => void;
}

export default function VesselSelection({ onComplete, onBack }: VesselSelectionProps) {
  const [selection, setSelection] = useState<VesselSelection>({
    type: 'glass',
    glassType: 'tall-tapered-decanter'
  });

  const [currentSlide, setCurrentSlide] = useState(0);

  const glassVessels = [
    {
      id: 'tall-tapered-decanter',
      name: 'Tall Tapered Decanter',
      description: 'Classic with a modern edge'
    },
    {
      id: 'round-stopper-decanter',
      name: 'Round Stopper Decanter',
      description: 'Classic with a modern edge'
    },
    {
      id: 'rectangular-decanter',
      name: 'Rectangular Decanter',
      description: 'Full-bodied and bold'
    }
  ];

  return (
    <div className="bg-[#f5f3f0] min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-sm tracking-wider text-gray-500 mb-4">STEP 02 — VESSEL</div>
          <h1 className="text-4xl md:text-5xl font-serif mb-4 text-gray-900">
            Choose Your Vessel
          </h1>
          <p className="text-lg text-gray-600">
            Your vessel defines the presentation, weight, and presence of your bespoke whisky.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <button
            onClick={() => setSelection({ ...selection, type: 'glass' })}
            className={`relative bg-white rounded-xl p-8 text-left transition-all ${
              selection.type === 'glass' ? 'ring-2 ring-[#a67c52] shadow-lg' : 'hover:shadow-md'
            }`}
          >
            {selection.type === 'glass' && (
              <div className="absolute top-6 right-6 w-8 h-8 bg-[#a67c52] rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
            )}
            <div className="text-xs tracking-wider text-gray-500 mb-3">GLASS</div>
            <h3 className="text-2xl font-serif mb-3">Glass</h3>
            <p className="text-gray-600 mb-6">Classic clarity and understated elegance</p>
            {selection.type === 'glass' && (
              <div className="flex items-center space-x-2 text-sm font-medium text-[#a67c52]">
                <Check className="w-4 h-4" />
                <span>Selected</span>
              </div>
            )}
            <div className="mt-6 flex justify-center">
              <div className="w-40 h-48 flex items-center justify-center">
                <svg viewBox="0 0 100 150" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="35" y="90" width="30" height="50" fill="#f5dac4" opacity="0.5"/>
                  <path d="M 30 20 L 35 90 L 65 90 L 70 20 Z" fill="none" stroke="#999" strokeWidth="2"/>
                  <circle cx="50" cy="15" r="8" fill="none" stroke="#999" strokeWidth="2"/>
                  <line x1="42" y1="15" x2="58" y2="15" stroke="#999" strokeWidth="2"/>
                  <rect x="35" y="90" width="30" height="5" fill="#ddd"/>
                </svg>
              </div>
            </div>
          </button>

          <button
            onClick={() => setSelection({ ...selection, type: 'crystal' })}
            className={`relative bg-white rounded-xl p-8 text-left transition-all ${
              selection.type === 'crystal' ? 'ring-2 ring-[#a67c52] shadow-lg' : 'hover:shadow-md'
            }`}
          >
            <div className="text-xs tracking-wider text-gray-500 mb-3">CRYSTAL</div>
            <h3 className="text-2xl font-serif mb-3">Crystal</h3>
            <p className="text-gray-600 mb-6">Unmatched brilliance and heirloom presence</p>
            <p className="text-sm text-gray-500">Available in premium cut crystal</p>
            <div className="mt-6 flex justify-center">
              <div className="w-40 h-48 flex items-center justify-center">
                <svg viewBox="0 0 100 150" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="30" y="80" width="40" height="55" fill="#f5dac4" opacity="0.5"/>
                  <path d="M 25 20 L 30 80 L 70 80 L 75 20 Z" fill="none" stroke="#999" strokeWidth="2"/>
                  <line x1="30" y1="35" x2="70" y2="35" stroke="#ccc" strokeWidth="1"/>
                  <line x1="30" y1="50" x2="70" y2="50" stroke="#ccc" strokeWidth="1"/>
                  <line x1="30" y1="65" x2="70" y2="65" stroke="#ccc" strokeWidth="1"/>
                  <circle cx="50" cy="15" r="8" fill="none" stroke="#999" strokeWidth="2"/>
                  <line x1="42" y1="15" x2="58" y2="15" stroke="#999" strokeWidth="2"/>
                  <rect x="30" y="80" width="40" height="5" fill="#ddd"/>
                </svg>
              </div>
            </div>
          </button>
        </div>

        {selection.type === 'glass' && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-serif mb-3">Choose Your Glass Vessel</h2>
              <p className="text-gray-600">Refined silhouettes designed to showcase colour and clarity.</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-8">
              <div className="flex items-center justify-between mb-8">
                <button
                  onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                  className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                  disabled={currentSlide === 0}
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <div className="flex-1 mx-8">
                  <div className="bg-gradient-to-b from-gray-800 to-gray-600 rounded-lg p-12 flex items-center justify-center">
                    <div className="relative">
                      <svg viewBox="0 0 120 180" className="w-32 md:w-48 h-64 md:h-80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <linearGradient id="whisky" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#d4a574" />
                            <stop offset="100%" stopColor="#a67c52" />
                          </linearGradient>
                        </defs>
                        <path d="M 30 30 L 40 140 L 80 140 L 90 30 Z" fill="url(#whisky)" opacity="0.6"/>
                        <path d="M 30 30 L 40 140 L 80 140 L 90 30 Z" fill="none" stroke="#fff" strokeWidth="2" opacity="0.8"/>
                        <circle cx="60" cy="22" r="10" fill="none" stroke="#fff" strokeWidth="2" opacity="0.8"/>
                        <line x1="50" y1="22" x2="70" y2="22" stroke="#fff" strokeWidth="2" opacity="0.8"/>
                        <rect x="40" y="140" width="40" height="8" fill="#444"/>
                        <rect x="45" y="148" width="30" height="4" fill="#666"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setCurrentSlide(Math.min(glassVessels.length - 1, currentSlide + 1))}
                  className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                  disabled={currentSlide === glassVessels.length - 1}
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-serif mb-2">{glassVessels[currentSlide].name}</h3>
                <p className="text-gray-600 mb-6">{glassVessels[currentSlide].description}</p>
                <button
                  onClick={() => setSelection({ ...selection, glassType: glassVessels[currentSlide].id })}
                  className="bg-[#a67c52] hover:bg-[#8b6644] text-white px-8 py-3 rounded-lg transition-colors font-medium"
                >
                  Select Glass Vessel
                </button>
              </div>

              <div className="flex justify-center items-center space-x-2 mt-6">
                {glassVessels.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      currentSlide === index ? 'bg-[#a67c52] w-8' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
              {glassVessels.map((vessel) => (
                <button
                  key={vessel.id}
                  onClick={() => {
                    setSelection({ ...selection, glassType: vessel.id });
                    setCurrentSlide(glassVessels.findIndex(v => v.id === vessel.id));
                  }}
                  className={`bg-gray-100 rounded-lg p-6 text-center hover:bg-gray-200 transition-all ${
                    selection.glassType === vessel.id ? 'ring-2 ring-[#a67c52]' : ''
                  }`}
                >
                  <div className="w-full h-32 flex items-center justify-center mb-3 bg-gray-200 rounded">
                    <div className="text-4xl">🥃</div>
                  </div>
                  <h4 className="font-semibold mb-1">{vessel.name}</h4>
                  <p className="text-sm text-gray-600">{vessel.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Vessel selected:</span>
            <span className="font-semibold">
              {selection.type === 'glass' ? 'Glass' : 'Crystal'} – {glassVessels.find(v => v.id === selection.glassType)?.name}
            </span>
          </div>
          <button
            onClick={() => onComplete(selection)}
            className="bg-[#a67c52] hover:bg-[#8b6644] text-white px-8 py-3 rounded-lg flex items-center space-x-2 transition-colors font-medium"
          >
            <span>Continue to Packaging</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
