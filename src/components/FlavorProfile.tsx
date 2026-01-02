import { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import type { FlavorProfile } from '../types';

interface FlavorProfileProps {
  onComplete: (profile: FlavorProfile) => void;
}

export default function FlavorProfile({ onComplete }: FlavorProfileProps) {
  const [activeTab, setActiveTab] = useState('flavour-profile');
  const [profile, setProfile] = useState<FlavorProfile>({
    direction: ['spicy-sweet', 'fruity'],
    fruits: ['apricot', 'orange-zest', 'lemon-zest'],
    sweetNotes: ['honey', 'vanilla'],
    spiceNotes: ['cinnamon'],
    oakFinishNotes: ['toasted-oak', 'sherry-richness'],
    finestFinishes: ['px-sherry', 'oloroso-nutty', 'port-red-fruit', 'wine-cask'],
    texture: ['bold']
  });

  const toggleSelection = (category: keyof FlavorProfile, value: string) => {
    setProfile(prev => {
      const current = prev[category] as string[];
      if (current.includes(value)) {
        return { ...prev, [category]: current.filter(v => v !== value) };
      } else {
        return { ...prev, [category]: [...current, value] };
      }
    });
  };

  return (
    <div className="bg-white min-h-screen py-8 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-sans font-bold mb-3 text-gray-900">
            How do you like your Whisky?
          </h1>
          <p className="text-base text-gray-600 font-sans">
            Choose the notes you love. We'll match your preferences to the closest cask profile, then fine-tune during sampling.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('flavour-profile')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'flavour-profile'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Flavour Profile
          </button>
          <button
            onClick={() => setActiveTab('fruits')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'fruits'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Fruits
          </button>
          <button
            onClick={() => setActiveTab('sweet-spice-smoke')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'sweet-spice-smoke'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Sweet/Spice/Smoke
          </button>
          <button
            onClick={() => setActiveTab('finish')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'finish'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Finish
          </button>
        </div>

        <div className="flex gap-8">
          <div className="flex-1 bg-white">
            {/* STEP 1 */}
            <div className="mb-10">
              <div className="text-xs text-gray-500 mb-2 font-sans uppercase tracking-wide">STEP 1</div>
              <h2 className="text-2xl font-sans font-semibold mb-3 text-gray-900">Pick your direction</h2>
              <div className="flex items-center justify-between mb-6">
                <p className="text-gray-600 text-sm font-sans">Choose as many as you like — we'll prioritise the strongest matches.</p>
                <button className="text-sm text-gray-500 hover:text-gray-700 font-sans">
                  Click or all
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button
                  onClick={() => toggleSelection('direction', 'spicy-sweet')}
                  className={`border-2 rounded-lg p-5 text-left transition-all relative ${
                    profile.direction.includes('spicy-sweet')
                      ? 'border-[#8b6644] bg-[#faf8f6]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {profile.direction.includes('spicy-sweet') && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-[#8b6644] rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                  <div className="w-full h-20 mb-3 flex items-center justify-center">
                    <div className="text-4xl">🍯</div>
                  </div>
                  <div className="font-semibold mb-1 text-sm">Spicy & Sweet</div>
                  <div className="text-xs text-gray-500">Think cinnamon & honey</div>
                </button>

                <button
                  onClick={() => toggleSelection('direction', 'fruity')}
                  className={`border-2 rounded-lg p-5 text-left transition-all relative ${
                    profile.direction.includes('fruity')
                      ? 'border-[#8b6644] bg-[#faf8f6]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {profile.direction.includes('fruity') && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-[#8b6644] rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                  <div className="w-full h-20 mb-3 flex items-center justify-center">
                    <div className="text-4xl">🍇</div>
                  </div>
                  <div className="font-semibold mb-1 text-sm">Fruity</div>
                  <div className="text-xs text-gray-500">Hints of berries, orchard fruits</div>
                </button>

                <button
                  onClick={() => toggleSelection('direction', 'sour-citrus')}
                  className={`border-2 rounded-lg p-5 text-left transition-all ${
                    profile.direction.includes('sour-citrus')
                      ? 'border-[#8b6644] bg-[#faf8f6]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="w-full h-20 mb-3 flex items-center justify-center">
                    <div className="text-4xl">🍋</div>
                  </div>
                  <div className="font-semibold mb-1 text-sm">Sour / Citrus</div>
                  <div className="text-xs text-gray-500">Zesty, lemony, sharp</div>
                </button>

                <button
                  onClick={() => toggleSelection('direction', 'rich-smoky')}
                  className={`border-2 rounded-lg p-5 text-left transition-all ${
                    profile.direction.includes('rich-smoky')
                      ? 'border-[#8b6644] bg-[#faf8f6]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="w-full h-20 mb-3 flex items-center justify-center">
                    <div className="text-4xl">💨</div>
                  </div>
                  <div className="font-semibold mb-1 text-sm">Rich, smoky notes</div>
                  <div className="text-xs text-gray-500">Rich, smoky notes</div>
                </button>
              </div>
            </div>

            {/* STEP 2 */}
            <div className="mb-10">
              <div className="text-xs text-gray-500 mb-2 font-sans uppercase tracking-wide">STEP 2</div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-sans font-semibold text-gray-900">Select the fruits you love</h2>
                <div className="flex space-x-4 text-sm">
                  <button className="text-gray-500 hover:text-gray-700 font-sans">Select All Citrus</button>
                  <button className="text-gray-500 hover:text-gray-700 font-sans">Select All Dark Fruits</button>
                  <button className="text-gray-500 hover:text-gray-700 font-sans">Clear All</button>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3 text-sm text-gray-900">Orchard</h3>
                  <div className="flex flex-wrap gap-4">
                    {['Apple', 'Pear'].map(fruit => (
                      <label key={fruit} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={profile.fruits.includes(fruit.toLowerCase())}
                          onChange={() => toggleSelection('fruits', fruit.toLowerCase())}
                          className="w-4 h-4 rounded border-gray-300 text-[#8b6644] focus:ring-[#8b6644]"
                        />
                        <span className="text-sm text-gray-700">{fruit}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 text-sm text-gray-900">Stone Fruit</h3>
                  <div className="flex flex-wrap gap-4">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={profile.fruits.includes('apricot')}
                        onChange={() => toggleSelection('fruits', 'apricot')}
                        className="w-4 h-4 rounded border-gray-300 text-[#8b6644] focus:ring-[#8b6644]"
                      />
                      <span className="text-sm font-medium text-gray-900">Apricot</span>
                    </label>
                    {['Peach', 'Plum', 'Cherry'].map(fruit => (
                      <label key={fruit} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={profile.fruits.includes(fruit.toLowerCase())}
                          onChange={() => toggleSelection('fruits', fruit.toLowerCase())}
                          className="w-4 h-4 rounded border-gray-300 text-[#8b6644] focus:ring-[#8b6644]"
                        />
                        <span className="text-sm text-gray-700">{fruit}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 text-sm text-gray-900">Berry</h3>
                  <div className="flex flex-wrap gap-4">
                    {['Strawberry', 'Raspberry', 'Blackberry'].map(fruit => (
                      <label key={fruit} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={profile.fruits.includes(fruit.toLowerCase())}
                          onChange={() => toggleSelection('fruits', fruit.toLowerCase())}
                          className="w-4 h-4 rounded border-gray-300 text-[#8b6644] focus:ring-[#8b6644]"
                        />
                        <span className="text-sm text-gray-700">{fruit}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 text-sm text-gray-900">Citrus</h3>
                  <div className="flex flex-wrap gap-4">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={profile.fruits.includes('orange-zest')}
                        onChange={() => toggleSelection('fruits', 'orange-zest')}
                        className="w-4 h-4 rounded border-gray-300 text-[#8b6644] focus:ring-[#8b6644]"
                      />
                      <span className="text-sm font-medium text-gray-900">Orange zest</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={profile.fruits.includes('lemon-zest')}
                        onChange={() => toggleSelection('fruits', 'lemon-zest')}
                        className="w-4 h-4 rounded border-gray-300 text-[#8b6644] focus:ring-[#8b6644]"
                      />
                      <span className="text-sm font-medium text-gray-900">Lemon zest</span>
                    </label>
                    {['Grapefruit', 'Pineapple', 'Mango', 'Drupefruit', 'Date'].map(fruit => (
                      <label key={fruit} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={profile.fruits.includes(fruit.toLowerCase())}
                          onChange={() => toggleSelection('fruits', fruit.toLowerCase())}
                          className="w-4 h-4 rounded border-gray-300 text-[#8b6644] focus:ring-[#8b6644]"
                        />
                        <span className="text-sm text-gray-700">{fruit}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 3 */}
            <div className="mb-10">
              <div className="text-xs text-gray-500 mb-2 font-sans uppercase tracking-wide">STEP 3</div>
              <h2 className="text-2xl font-sans font-semibold mb-4 flex items-center text-gray-900">
                Other notes <ChevronRight className="w-5 h-5 ml-2 text-gray-400" />
              </h2>
            </div>

            {/* STEP 4 */}
            <div className="mb-10">
              <div className="text-xs text-gray-500 mb-2 font-sans uppercase tracking-wide">STEP 4</div>
              <h2 className="text-2xl font-sans font-semibold mb-6 text-gray-900">Customise your texture & intensity</h2>

              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <h3 className="font-semibold mb-4 text-sm text-gray-900">Sweet Notes</h3>
                  <div className="space-y-3">
                    {[
                      { value: 'honey', label: 'Honey' },
                      { value: 'vanilla', label: 'Vanilla' },
                      { value: 'caramel-toffee', label: 'Caramel / Toffee' },
                      { value: 'brown-sugar', label: 'Brown sugar' },
                      { value: 'maple', label: 'Maple' }
                    ].map(item => (
                      <label key={item.value} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={profile.sweetNotes.includes(item.value)}
                          onChange={() => toggleSelection('sweetNotes', item.value)}
                          className="w-4 h-4 rounded border-gray-300 text-[#8b6644] focus:ring-[#8b6644]"
                        />
                        <span className={`text-sm ${profile.sweetNotes.includes(item.value) ? 'font-medium text-gray-900' : 'text-gray-700'}`}>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4 text-sm text-gray-900">Spice Notes</h3>
                  <div className="space-y-3">
                    {[
                      { value: 'cinnamon', label: 'Cinnamon' },
                      { value: 'nutmeg', label: 'Nutmeg' },
                      { value: 'clove', label: 'Clove' },
                      { value: 'ginger', label: 'Ginger' },
                      { value: 'black-pepper', label: 'Black pepper' },
                      { value: 'cardamom', label: 'Cardamom' }
                    ].map(item => (
                      <label key={item.value} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={profile.spiceNotes.includes(item.value)}
                          onChange={() => toggleSelection('spiceNotes', item.value)}
                          className="w-4 h-4 rounded border-gray-300 text-[#8b6644] focus:ring-[#8b6644]"
                        />
                        <span className={`text-sm ${profile.spiceNotes.includes(item.value) ? 'font-medium text-gray-900' : 'text-gray-700'}`}>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4 text-sm text-gray-900">Oak & Finish Notes</h3>
                  <div className="space-y-3">
                    {[
                      { value: 'toasted-oak', label: 'Toasted oak' },
                      { value: 'sherry-richness', label: 'Sherry richness' },
                      { value: 'wine-cask-influence', label: 'Wine cask influence' },
                      { value: 'port-style-sweetness', label: 'Port-style sweetness' },
                      { value: 'nutty-oloroso', label: 'Nutty / Oloroso' }
                    ].map(item => (
                      <label key={item.value} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={profile.oakFinishNotes.includes(item.value)}
                          onChange={() => toggleSelection('oakFinishNotes', item.value)}
                          className="w-4 h-4 rounded border-gray-300 text-[#8b6644] focus:ring-[#8b6644]"
                        />
                        <span className={`text-sm ${profile.oakFinishNotes.includes(item.value) ? 'font-medium text-gray-900' : 'text-gray-700'}`}>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 5 */}
            <div className="mb-10">
              <div className="text-xs text-gray-500 mb-2 font-sans uppercase tracking-wide">STEP 5</div>
              <h2 className="text-2xl font-sans font-semibold mb-4 flex items-center text-gray-900">
                Finest Finishes <ChevronRight className="w-5 h-5 ml-2 text-gray-400" />
              </h2>
              <div className="inline-block bg-[#8b6644] text-white text-xs px-3 py-1 rounded-full mb-6 font-sans">
                ★ Boldest Choice (BEST)
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { value: 'px-sherry', label: 'PX / Sherry', desc: 'Raisin, Fig, Chocolate', tags: ['Orange', 'Spice'] },
                  { value: 'oloroso-nutty', label: 'Oloroso / Nutty', desc: 'Nutty, Walnut, Toffee', tags: ['Orange', 'Smart'] },
                  { value: 'port-red-fruit', label: 'Port / Red Fruit', desc: 'Retry, Dark Fruit', tags: ['Stacurty', 'sfcy'] },
                  { value: 'wine-cask', label: 'Wine Cask', desc: 'Berry rich, Wine-spice', tags: ['Vanilla', 'Spice', 'Toast'] }
                ].map(finish => (
                  <div
                    key={finish.value}
                    onClick={() => toggleSelection('finestFinishes', finish.value)}
                    className={`border-2 rounded-lg p-4 hover:border-[#8b6644] transition-all cursor-pointer ${
                      profile.finestFinishes.includes(finish.value) ? 'border-[#8b6644] bg-[#faf8f6]' : 'border-gray-200'
                    }`}
                  >
                    <div className="w-full h-16 mb-3 flex items-center justify-center bg-gray-100 rounded">
                      <div className="text-3xl">🥃</div>
                    </div>
                    <div className="font-semibold mb-1 text-sm text-gray-900">{finish.label}</div>
                    <div className="text-xs text-gray-500 mb-2">{finish.desc}</div>
                    <div className="flex flex-wrap gap-1">
                      {finish.tags.map(tag => (
                        <span
                          key={tag}
                          className={`text-xs px-2 py-0.5 rounded ${
                            profile.finestFinishes.includes(finish.value)
                              ? 'bg-[#8b6644] text-white'
                              : 'bg-gray-200 text-gray-700'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar - Your Flavour Profile */}
          <div className="w-80 bg-white border border-gray-200 rounded-lg p-6 h-fit sticky top-6">
            <h3 className="font-semibold text-lg mb-6 text-gray-900 font-sans">Your Flavour Profile</h3>

            <div className="space-y-4 text-sm">
              <div>
                <div className="text-gray-500 mb-1 text-xs font-sans">Direction</div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#8b6644]" />
                  <span className="font-medium text-gray-900">Fruity</span>
                </div>
              </div>

              <div>
                <div className="text-gray-500 mb-1 text-xs font-sans">Fruits</div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#8b6644]" />
                  <span className="text-gray-700">Apricot, Cherry</span>
                </div>
              </div>

              <div>
                <div className="text-gray-500 mb-1 text-xs font-sans">Sweet</div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#8b6644]" />
                  <span className="text-gray-700">Honey Vanilla</span>
                </div>
              </div>

              <div>
                <div className="text-gray-500 mb-1 text-xs font-sans">Spice</div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#8b6644]" />
                  <span className="text-gray-700">Cinnamon</span>
                </div>
              </div>

              <div>
                <div className="text-gray-500 mb-1 text-xs font-sans">Oak & Finish</div>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-[#8b6644]" />
                    <span className="text-gray-700">Sherry richness</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-[#8b6644]" />
                    <span className="text-gray-700">Toasted oak</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-gray-500 mb-1 text-xs font-sans">Texture</div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#8b6644]" />
                  <span className="font-medium text-gray-900">Bold</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onComplete(profile)}
              className="w-full bg-[#8b6644] hover:bg-[#7a5638] text-white px-6 py-3 rounded-lg mt-8 transition-colors font-medium text-sm font-sans"
            >
              Continue:<br />
              <span className="text-xs font-normal">See Matching Cask Styles</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
