import { useState } from 'react';
import { Upload, Image, Type, ArrowRight, Undo2, Redo2, Save, Share2, Plus } from 'lucide-react';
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
    designNotes: '',
    discussionPreference: 'open-to-suggestions'
  });

  const labelColors = ['#1a1a1a', '#4a4a4a', '#8a8a8a', '#d4c5b0'];
  const foilColors = ['#d4a574', '#c0c0c0', '#4a4a4a', '#8a8a8a', '#ffffff'];
  const glassTints = ['#1a1a1a', '#4a4a4a', 'transparent', '#ffffff'];

  return (
    <div className="bg-white min-h-screen py-12 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-sm tracking-wider text-gray-500 mb-4 font-sans uppercase">STEP 04 — CUSTOMISE</div>
          <h1 className="text-4xl md:text-5xl font-sans font-bold mb-4 text-gray-900">
            Client Design Studio
          </h1>
          <p className="text-lg text-gray-600 font-sans">
            Collaborate with our designers to bring your bespoke whisky vision to life.
          </p>
        </div>

        <div className="flex gap-6">
          {/* Left Column - Art Toolbox */}
          <div className="w-80 bg-white border border-gray-200 rounded-lg p-6 h-fit">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900 font-sans">Art Toolbox</h2>
              <button className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </button>
            </div>

            <div className="space-y-6">
              {/* Upload & Inspiration */}
              <div>
                <h3 className="font-medium mb-3 text-sm text-gray-900 font-sans">Upload & Inspiration</h3>
                <button className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 flex items-center justify-between hover:border-[#8b6644] transition-colors">
                  <span className="text-sm text-gray-600 font-sans">Upload Inspiration</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </button>
                <p className="text-xs text-gray-500 mt-2 font-sans">
                  Upload anything that represents the look, feel, or story you want.
                </p>
              </div>

              {/* Colours & Materials */}
              <div>
                <h3 className="font-medium mb-4 text-sm text-gray-900 font-sans">Colours & Materials</h3>
                
                <div className="mb-4">
                  <label className="text-sm text-gray-600 mb-2 block font-sans">Label background</label>
                  <div className="flex space-x-2">
                    {labelColors.map(color => (
                      <button
                        key={color}
                        onClick={() => setDesign({ ...design, labelBackground: color })}
                        className={`w-8 h-8 rounded border-2 ${
                          design.labelBackground === color ? 'border-[#8b6644] ring-2 ring-[#8b6644] ring-offset-1' : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="text-sm text-gray-600 mb-2 block font-sans">Foil colour</label>
                  <div className="flex space-x-2">
                    {foilColors.map(color => (
                      <button
                        key={color}
                        onClick={() => setDesign({ ...design, foilColor: color })}
                        className={`w-8 h-8 rounded border-2 ${
                          design.foilColor === color ? 'border-[#8b6644] ring-2 ring-[#8b6644] ring-offset-1' : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="text-sm text-gray-600 mb-2 block font-sans">Glass tint</label>
                  <div className="flex space-x-2">
                    {glassTints.map((tint, idx) => (
                      <button
                        key={idx}
                        onClick={() => setDesign({ ...design, glassTint: tint })}
                        className={`w-8 h-8 rounded border-2 ${
                          design.glassTint === tint ? 'border-[#8b6644] ring-2 ring-[#8b6644] ring-offset-1' : 'border-gray-300'
                        } ${tint === 'transparent' ? 'bg-white border-dashed' : ''}`}
                        style={{ backgroundColor: tint === 'transparent' ? 'white' : tint }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Paper texture */}
              <div>
                <h3 className="font-medium mb-4 text-sm text-gray-900 font-sans">Paper texture</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 font-sans">Clear</span>
                    <select
                      value={design.paperTexture}
                      onChange={(e) => setDesign({ ...design, paperTexture: e.target.value })}
                      className="text-sm border border-gray-300 rounded px-2 py-1 font-sans"
                    >
                      <option value="clear">Clear</option>
                      <option value="smoked">Smoked</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 font-sans">Matte</span>
                    <select
                      value={design.matte}
                      onChange={(e) => setDesign({ ...design, matte: e.target.value })}
                      className="text-sm border border-gray-300 rounded px-2 py-1 font-sans"
                    >
                      <option value="linen">Linen</option>
                      <option value="smooth">Smooth</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 font-sans">Wood</span>
                    <select
                      value={design.wood}
                      onChange={(e) => setDesign({ ...design, wood: e.target.value })}
                      className="text-sm border border-gray-300 rounded px-2 py-1 font-sans"
                    >
                      <option value="matte">Matte</option>
                      <option value="glossy">Glossy</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Text & Typography */}
              <div>
                <h3 className="font-medium mb-4 text-sm text-gray-900 font-sans">Text & Typography</h3>
                <input
                  type="text"
                  value={design.text}
                  onChange={(e) => setDesign({ ...design, text: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-3 font-sans"
                  placeholder="Enter text"
                />
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-900 rounded p-3 text-center">
                    <div className="text-white text-xs font-serif font-bold">{design.text}</div>
                    <div className="text-gray-400 text-xs mt-1 font-sans">Vintage Scotch Whisky</div>
                  </div>
                  <div className="border-2 border-gray-300 rounded p-3 text-center">
                    <div className="text-2xl">👑</div>
                    <div className="text-xs mt-1 text-gray-700 font-sans">B</div>
                  </div>
                  <div className="col-span-2 border border-gray-300 rounded p-3 text-center">
                    <div className="text-3xl">⌚</div>
                  </div>
                </div>
              </div>

              {/* Additional Text Fields */}
              <div className="pt-4 border-t border-gray-200">
                <input
                  type="text"
                  value={design.text}
                  onChange={(e) => setDesign({ ...design, text: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-2 font-sans"
                  placeholder="BARNES"
                />
                <input
                  type="text"
                  defaultValue="Vintage Scotch Whisky"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-2 font-sans"
                />
                <input
                  type="text"
                  defaultValue="A dedication to David James Barnes"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm font-sans"
                />
              </div>
            </div>
          </div>

          {/* Center Column - Concept Preview */}
          <div className="flex-1 bg-white">
            <div className="bg-gradient-to-b from-gray-800 via-gray-700 to-gray-900 rounded-lg p-8 mb-4 relative">
              {/* Action buttons */}
              <div className="absolute top-4 right-4 flex space-x-2 z-10">
                <button className="w-8 h-8 bg-white bg-opacity-20 hover:bg-opacity-30 rounded flex items-center justify-center">
                  <Undo2 className="w-4 h-4 text-white" />
                </button>
                <button className="w-8 h-8 bg-white bg-opacity-20 hover:bg-opacity-30 rounded flex items-center justify-center">
                  <Redo2 className="w-4 h-4 text-white" />
                </button>
                <button className="w-8 h-8 bg-white bg-opacity-20 hover:bg-opacity-30 rounded flex items-center justify-center">
                  <Save className="w-4 h-4 text-white" />
                </button>
                <button className="w-8 h-8 bg-white bg-opacity-20 hover:bg-opacity-30 rounded flex items-center justify-center">
                  <Share2 className="w-4 h-4 text-white" />
                </button>
                <button className="w-8 h-8 bg-white bg-opacity-20 hover:bg-opacity-30 rounded flex items-center justify-center">
                  <Plus className="w-4 h-4 text-white" />
                </button>
              </div>

              <div className="flex items-center justify-center min-h-[500px]">
                <div className="relative">
                  {/* Decanter with label */}
                  <svg viewBox="0 0 200 300" className="w-64 h-96" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="bottleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#d4a574" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#8b6644" stopOpacity="0.5" />
                      </linearGradient>
                    </defs>
                    {/* Decanter body */}
                    <rect x="60" y="100" width="80" height="180" fill="url(#bottleGradient)" stroke="#fff" strokeWidth="2" opacity="0.8"/>
                    {/* Label */}
                    <rect x="65" y="110" width="70" height="50" fill={design.labelBackground} opacity="0.95"/>
                    <text x="100" y="135" textAnchor="middle" fill={design.foilColor} fontSize="14" fontWeight="bold" fontFamily="serif">{design.text}</text>
                    <text x="100" y="148" textAnchor="middle" fill="#999" fontSize="7" fontFamily="sans-serif">Vintage Scotch Whisky</text>
                    {/* Crest */}
                    <circle cx="100" cy="125" r="12" fill={design.foilColor} opacity="0.3"/>
                    {/* Stopper */}
                    <path d="M 80 90 L 85 100 L 115 100 L 120 90 Z" fill="#666" stroke="#fff" strokeWidth="1"/>
                    <circle cx="100" cy="85" r="8" fill="none" stroke="#fff" strokeWidth="2"/>
                  </svg>
                  
                  {/* Gift box (simplified) */}
                  <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 w-72 h-32 bg-gray-900 rounded border-2 border-gray-700">
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-72 h-2 bg-[#d4a574]"></div>
                    <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-16 h-16 border-2 border-[#d4a574] rounded-full flex items-center justify-center">
                      <span className="text-[#d4a574] font-bold text-xl">B</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-gray-500 font-sans">
              Concept preview — final design refined by our studio
            </p>
          </div>

          {/* Right Column - Design Notes & Summary */}
          <div className="w-80 space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold mb-4 text-gray-900 font-sans">Design Notes</h3>
              <textarea
                value={design.designNotes}
                onChange={(e) => setDesign({ ...design, designNotes: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-3 text-sm resize-none font-sans"
                rows={4}
                placeholder="Tell us anything that matters — story, inspiration, occasion..."
              />
              <div className="flex items-center justify-between mt-4">
                <div className="flex space-x-2 text-gray-400">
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
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold mb-4 text-gray-900 font-sans">Discussion / Requests</h3>
              <div className="space-y-3">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={design.discussionPreference === 'open-to-suggestions'}
                    onChange={() => setDesign({ ...design, discussionPreference: 'open-to-suggestions' })}
                    className="w-4 h-4 rounded border-gray-300 text-[#8b6644] focus:ring-[#8b6644]"
                  />
                  <span className="text-sm text-gray-700 font-sans">Open to designer suggestions</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={design.discussionPreference === 'strict-layout'}
                    onChange={() => setDesign({ ...design, discussionPreference: 'strict-layout' })}
                    className="w-4 h-4 rounded border-gray-300 text-[#8b6644] focus:ring-[#8b6644]"
                  />
                  <span className="text-sm text-gray-700 font-sans">Strictly follow my layout</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={design.discussionPreference === 'surprise-me'}
                    onChange={() => setDesign({ ...design, discussionPreference: 'surprise-me' })}
                    className="w-4 h-4 rounded border-gray-300 text-[#8b6644] focus:ring-[#8b6644]"
                  />
                  <span className="text-sm text-gray-700 font-sans">Surprise me (within my style)</span>
                </label>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold mb-4 text-gray-900 font-sans">Summary Snapshot</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-600 font-sans">Vessel: </span>
                  <span className="font-medium text-gray-900 font-sans">Crystal - Cut Decanter</span>
                </div>
                <div>
                  <span className="text-gray-600 font-sans">Packaging: </span>
                  <span className="font-medium text-gray-900 font-sans">Premium Gift Box</span>
                </div>
                <div>
                  <span className="text-gray-600 font-sans">Colour direction: </span>
                  <span className="font-medium text-gray-900 font-sans">Black / Gold</span>
                </div>
                <div>
                  <span className="text-gray-600 font-sans">Tone: </span>
                  <span className="font-medium text-gray-900 font-sans">Bold, classic</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onComplete(design)}
              className="w-full bg-[#8b6644] hover:bg-[#7a5638] text-white px-6 py-3 rounded-lg transition-colors font-medium font-sans"
            >
              Submit Design Brief
            </button>

            <p className="text-xs text-gray-500 text-center font-sans">
              Our design team will review your selection and refine this into a final bespoke presentation.
            </p>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="mt-8 flex items-center justify-between bg-white border-t border-gray-200 pt-6">
          <div className="flex items-center space-x-4">
            <span className="text-gray-600 font-sans">Vessel & Packaging selected:</span>
            <span className="font-semibold text-gray-900 font-sans">Glass – Tall Tapered Decanter & Premium Gift Box</span>
          </div>
          <button
            onClick={() => onComplete(design)}
            className="bg-[#8b6644] hover:bg-[#7a5638] text-white px-8 py-3 rounded-lg flex items-center space-x-2 transition-colors font-medium font-sans"
          >
            <span>Submit Design Brief</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <p className="text-center text-sm text-gray-500 mt-4 font-sans">
          Our design team will review your selection and refine this into a final bespoke presentation.
        </p>
      </div>
    </div>
  );
}
