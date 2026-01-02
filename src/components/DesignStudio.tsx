import { useState } from 'react';
import { Upload, Image, Type, ChevronRight, ArrowRight } from 'lucide-react';
import type { DesignCustomization } from '../types';

interface DesignStudioProps {
  onComplete: (design: DesignCustomization) => void;
  onBack: () => void;
}

export default function DesignStudio({ onComplete, onBack }: DesignStudioProps) {
  const [design, setDesign] = useState<DesignCustomization>({
    labelBackground: '#1a1a1a',
    foilColor: '#d4a574',
    glassTint: '#1a1a1a',
    paperTexture: 'smoked',
    matte: 'linen',
    wood: 'matte',
    text: 'BARNES',
    designNotes: "Tell us anything that matters – story, inspiration, occasion...",
    discussionPreference: 'open-to-suggestions'
  });

  const [activeSection, setActiveSection] = useState<string>('upload');

  return (
    <div className="bg-[#f5f3f0] min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-sm tracking-wider text-gray-500 mb-4">STEP 04 — CUSTOMISE</div>
          <h1 className="text-4xl md:text-5xl font-serif mb-4 text-gray-900">
            Client Design Studio
          </h1>
          <p className="text-lg text-gray-600">
            Collaborate with our designers to bring your bespoke whisky vision to life.
          </p>
        </div>

        <div className="flex gap-6">
          <div className="w-80 bg-white rounded-xl shadow-sm p-6 h-fit">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Art Toolbox</h2>
              <button className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => setActiveSection('upload')}
                className={`w-full flex items-center justify-between p-4 rounded-lg text-left transition-all ${
                  activeSection === 'upload' ? 'bg-[#faf8f6]' : 'hover:bg-gray-50'
                }`}
              >
                <span className="font-medium">Upload & Inspiration</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              {activeSection === 'upload' && (
                <div className="ml-4 p-4 bg-[#faf8f6] rounded-lg">
                  <button className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 flex items-center justify-between hover:border-[#a67c52] transition-colors">
                    <span className="text-sm">Upload Inspiration</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-gray-500 mt-2">
                    Upload anything that represents the look, feel, or story you want.
                  </p>
                </div>
              )}

              <button
                onClick={() => setActiveSection('colors')}
                className="w-full flex items-center justify-between p-4 rounded-lg text-left hover:bg-gray-50 transition-all"
              >
                <span className="font-medium">Colours & Materials</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              {activeSection === 'colors' && (
                <div className="ml-4 space-y-4">
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Label background</label>
                    <div className="flex space-x-2">
                      {['#1a1a1a', '#d4a574', '#8b6644', '#f5f3f0'].map(color => (
                        <button
                          key={color}
                          onClick={() => setDesign({ ...design, labelBackground: color })}
                          className={`w-8 h-8 rounded border-2 ${
                            design.labelBackground === color ? 'border-[#a67c52]' : 'border-gray-300'
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Foil colour</label>
                    <div className="flex space-x-2">
                      {['#d4a574', '#8b6644', '#666', '#f5f3f0'].map(color => (
                        <button
                          key={color}
                          onClick={() => setDesign({ ...design, foilColor: color })}
                          className={`w-8 h-8 rounded border-2 ${
                            design.foilColor === color ? 'border-[#a67c52]' : 'border-gray-300'
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Glass tint</label>
                    <div className="flex space-x-2">
                      {['#1a1a1a', '#666', '#999', '#f5f3f0'].map(color => (
                        <button
                          key={color}
                          onClick={() => setDesign({ ...design, glassTint: color })}
                          className={`w-8 h-8 rounded border-2 ${
                            design.glassTint === color ? 'border-[#a67c52]' : 'border-gray-300'
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={() => setActiveSection('texture')}
                className="w-full flex items-center justify-between p-4 rounded-lg text-left hover:bg-gray-50 transition-all"
              >
                <span className="font-medium">Paper texture</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              {activeSection === 'texture' && (
                <div className="ml-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Clear</span>
                    <button className="w-6 h-6 rounded bg-gray-200"></button>
                    <select
                      value={design.paperTexture}
                      onChange={(e) => setDesign({ ...design, paperTexture: e.target.value })}
                      className="text-sm border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="clear">Clear</option>
                      <option value="smoked">Smoked</option>
                      <option value="textured">Textured</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm">Matte</span>
                    <select
                      value={design.matte}
                      onChange={(e) => setDesign({ ...design, matte: e.target.value })}
                      className="text-sm border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="linen">Linen</option>
                      <option value="smooth">Smooth</option>
                      <option value="rough">Rough</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm">Wood</span>
                    <select
                      value={design.wood}
                      onChange={(e) => setDesign({ ...design, wood: e.target.value })}
                      className="text-sm border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="matte">Matte</option>
                      <option value="glossy">Glossy</option>
                      <option value="natural">Natural</option>
                    </select>
                  </div>
                </div>
              )}

              <button
                onClick={() => setActiveSection('typography')}
                className="w-full flex items-center justify-between p-4 rounded-lg text-left hover:bg-gray-50 transition-all"
              >
                <span className="font-medium">Text & Typography</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              {activeSection === 'typography' && (
                <div className="ml-4">
                  <input
                    type="text"
                    value={design.text}
                    onChange={(e) => setDesign({ ...design, text: e.target.value })}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-3"
                    placeholder="Enter text"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-900 rounded p-3 text-center">
                      <div className="text-white text-xs font-serif">BARNES</div>
                      <div className="text-gray-400 text-xs mt-1">Vintage Scotch Whisky</div>
                    </div>
                    <div className="border-2 border-gray-300 rounded p-3 text-center">
                      <div className="text-2xl">👑</div>
                      <div className="text-xs mt-1">BS</div>
                    </div>
                    <div className="col-span-2">
                      <img src="/api/placeholder/200/100" alt="Pocket watch" className="w-full rounded" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <button
                onClick={() => setActiveSection('typography2')}
                className="w-full flex items-center justify-between p-4 rounded-lg text-left hover:bg-gray-50 transition-all"
              >
                <span className="font-medium">Text & Typography</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="mt-4 p-4 bg-[#faf8f6] rounded-lg">
                <div className="font-semibold mb-2">{design.text}</div>
                <div className="text-sm text-gray-600 mb-2">Vintage Scotch Whisky</div>
                <div className="text-xs text-gray-500">A dedication to David James Barnes</div>
              </div>
            </div>
          </div>

          <div className="flex-1 bg-white rounded-xl shadow-sm p-8">
            <div className="bg-gradient-to-b from-gray-800 to-gray-600 rounded-lg p-8 mb-4">
              <div className="flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-black opacity-50 blur-2xl"></div>
                  <div className="relative bg-gray-900 rounded-lg p-8" style={{ width: '400px', height: '400px' }}>
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="relative">
                        <svg viewBox="0 0 200 300" className="w-48 h-72" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                            <linearGradient id="bottle" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#d4a574" stopOpacity="0.3" />
                              <stop offset="100%" stopColor="#a67c52" stopOpacity="0.5" />
                            </linearGradient>
                          </defs>
                          <rect x="60" y="100" width="80" height="180" fill="url(#bottle)" stroke="#fff" strokeWidth="2" opacity="0.8"/>
                          <rect x="65" y="110" width="70" height="50" fill="#1a1a1a" opacity="0.9"/>
                          <text x="100" y="135" textAnchor="middle" fill="#d4a574" fontSize="12" fontWeight="bold">BARNES</text>
                          <text x="100" y="148" textAnchor="middle" fill="#999" fontSize="6">Vintage Scotch Whisky</text>
                          <circle cx="100" cy="125" r="15" fill="#d4a574" opacity="0.3"/>
                          <path d="M 80 90 L 85 100 L 115 100 L 120 90 Z" fill="#666" stroke="#fff" strokeWidth="1"/>
                          <circle cx="100" cy="85" r="8" fill="none" stroke="#fff" strokeWidth="2"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-gray-500">
              Concept preview — final design refined by our studio
            </p>
          </div>

          <div className="w-80 space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold mb-4">Design Notes</h3>
              <textarea
                value={design.designNotes}
                onChange={(e) => setDesign({ ...design, designNotes: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-3 text-sm resize-none"
                rows={4}
                placeholder="Tell us anything that matters – story, inspiration, occasion..."
              />
              <div className="flex items-center justify-between mt-4 text-gray-400">
                <div className="flex space-x-2">
                  <button className="hover:text-gray-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                  <button className="hover:text-gray-600">
                    <Upload className="w-5 h-5" />
                  </button>
                  <button className="hover:text-gray-600">
                    <Image className="w-5 h-5" />
                  </button>
                  <button className="hover:text-gray-600">
                    <Type className="w-5 h-5" />
                  </button>
                </div>
                <button className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded text-sm">
                  Save
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold mb-4">Discussion / Requests</h3>
              <div className="space-y-3">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={design.discussionPreference === 'open-to-suggestions'}
                    onChange={() => setDesign({ ...design, discussionPreference: 'open-to-suggestions' })}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-sm">Open to designer suggestions</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={design.discussionPreference === 'strict-layout'}
                    onChange={() => setDesign({ ...design, discussionPreference: 'strict-layout' })}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-sm">Strictly follow my layout</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={design.discussionPreference === 'surprise-me'}
                    onChange={() => setDesign({ ...design, discussionPreference: 'surprise-me' })}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-sm">Surprise me (within my style)</span>
                </label>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold mb-4">Summary Snapshot</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-600">Vessel: </span>
                  <span className="font-medium">Crystal - Cut Decanter</span>
                </div>
                <div>
                  <span className="text-gray-600">Packaging: </span>
                  <span className="font-medium">Premium Gift Box</span>
                </div>
                <div>
                  <span className="text-gray-600">Colour direction: </span>
                  <span className="font-medium">Black / Gold</span>
                </div>
                <div>
                  <span className="text-gray-600">Tone: </span>
                  <span className="font-medium">Bold, classic</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onComplete(design)}
              className="w-full bg-[#a67c52] hover:bg-[#8b6644] text-white px-6 py-3 rounded-lg transition-colors font-medium"
            >
              Submit Design Brief
            </button>

            <p className="text-xs text-gray-500 text-center">
              Our design team will matew your selercation and fo this in into a final bespoke presentation.
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Vessel & Packaging selected:</span>
            <span className="font-semibold">Glass – Tall Tapered Decanter & Premium Gift Box</span>
          </div>
          <button
            onClick={() => onComplete(design)}
            className="bg-[#a67c52] hover:bg-[#8b6644] text-white px-8 py-3 rounded-lg flex items-center space-x-2 transition-colors font-medium"
          >
            <span>Submit Design Brief</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <p className="text-center text-sm text-gray-500 mt-4">
          Our design team will matew your identation and fo this in into a final bespoke presentation.
        </p>
      </div>
    </div>
  );
}
