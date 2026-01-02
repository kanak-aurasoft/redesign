import { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import type { FlavorProfile } from '../types';

interface FlavorProfileProps {
  onComplete: (profile: FlavorProfile) => void;
}

export default function FlavorProfile({ onComplete }: FlavorProfileProps) {
  const [profile, setProfile] = useState<FlavorProfile>({
    direction: ['fruity'],
    fruits: ['apricot', 'orange-zest', 'lemon-zest'],
    sweetNotes: ['honey', 'vanilla'],
    spiceNotes: ['cinnamon'],
    oakFinishNotes: ['toasted-oak', 'sherry-richness'],
    finestFinishes: [],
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

  const toggleSingleSelection = (category: keyof FlavorProfile, value: string) => {
    setProfile(prev => ({ ...prev, [category]: [value] }));
  };

  return (
    <div className="bg-[#f5f3f0] min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4 text-sm">
            <button className="w-6 h-6 rounded-full bg-[#a67c52] text-white flex items-center justify-center">
              <Check className="w-4 h-4" />
            </button>
            <span className="text-gray-600">Flavour Profile</span>
            <span className="text-gray-400">—</span>
            <button className="w-6 h-6 rounded-full border-2 border-gray-300"></button>
            <span className="text-gray-400">Fruits</span>
            <span className="text-gray-400">—</span>
            <button className="w-6 h-6 rounded-full border-2 border-gray-300"></button>
            <span className="text-gray-400">Sweet/Spice/Smoke</span>
            <span className="text-gray-400">—</span>
            <button className="w-6 h-6 rounded-full border-2 border-gray-300"></button>
            <span className="text-gray-400">Finish</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-serif mb-4 text-gray-900">
            How do you like your Whisky?
          </h1>
          <p className="text-lg text-gray-600">
            Choose the notes you love. We'll match your preferences to the closest<br />
            cask profile, then fine-tune during sampling sampling.
          </p>
        </div>

        <div className="flex gap-8">
          <div className="flex-1 bg-white rounded-xl shadow-sm p-8">
            <div className="mb-10">
              <div className="text-sm text-gray-500 mb-2">STEP 1</div>
              <h2 className="text-2xl font-serif mb-3">Pick your direction</h2>
              <div className="flex items-center justify-between mb-6">
                <p className="text-gray-600 text-sm">Choose as many as you like — we'll prioritise the strongest matches.</p>
                <button className="text-sm text-gray-400 hover:text-gray-600">
                  <span className="mr-1">☐</span> Click or all
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button
                  onClick={() => toggleSelection('direction', 'spicy-sweet')}
                  className={`border-2 rounded-lg p-4 text-left transition-all ${
                    profile.direction.includes('spicy-sweet')
                      ? 'border-[#a67c52] bg-[#faf8f6]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="w-full h-20 mb-3 flex items-center justify-center">
                    <div className="text-4xl">🌶️</div>
                  </div>
                  <div className="font-semibold mb-1">Spicy & Sweet</div>
                  <div className="text-xs text-gray-500">Think cinnamon & honey</div>
                </button>

                <button
                  onClick={() => toggleSelection('direction', 'fruity')}
                  className={`border-2 rounded-lg p-4 text-left transition-all ${
                    profile.direction.includes('fruity')
                      ? 'border-[#a67c52] bg-[#faf8f6]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="w-full h-20 mb-3 flex items-center justify-center relative">
                    {profile.direction.includes('fruity') && (
                      <div className="absolute top-0 right-0 w-6 h-6 bg-[#a67c52] rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <div className="text-4xl">🍊</div>
                  </div>
                  <div className="font-semibold mb-1">Fruity</div>
                  <div className="text-xs text-gray-500">Hints of berries, orchard fruits</div>
                </button>

                <button
                  onClick={() => toggleSelection('direction', 'sour-citrus')}
                  className={`border-2 rounded-lg p-4 text-left transition-all ${
                    profile.direction.includes('sour-citrus')
                      ? 'border-[#a67c52] bg-[#faf8f6]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="w-full h-20 mb-3 flex items-center justify-center">
                    <div className="text-4xl">🍋</div>
                  </div>
                  <div className="font-semibold mb-1">Sour / Citrus</div>
                  <div className="text-xs text-gray-500">Zesty, lemony, sharp</div>
                </button>

                <button
                  onClick={() => toggleSelection('direction', 'rich-smoky')}
                  className={`border-2 rounded-lg p-4 text-left transition-all ${
                    profile.direction.includes('rich-smoky')
                      ? 'border-[#a67c52] bg-[#faf8f6]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="w-full h-20 mb-3 flex items-center justify-center">
                    <div className="text-4xl">💨</div>
                  </div>
                  <div className="font-semibold mb-1">Rich, smoky notes</div>
                  <div className="text-xs text-gray-500">Rich, smoky notes</div>
                </button>
              </div>
            </div>

            <div className="mb-10">
              <div className="text-sm text-gray-500 mb-2">STEP 2</div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-serif">Select the fruits you love</h2>
                <div className="flex space-x-4 text-sm">
                  <button className="text-gray-500 hover:text-gray-700">Select All Citrus</button>
                  <button className="text-gray-500 hover:text-gray-700">Select All Dark Fruits</button>
                  <button className="text-gray-500 hover:text-gray-700">Clear All</button>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">Orchard</h3>
                  <div className="flex flex-wrap gap-4">
                    {['Apple', 'Pear'].map(fruit => (
                      <label key={fruit} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={profile.fruits.includes(fruit.toLowerCase())}
                          onChange={() => toggleSelection('fruits', fruit.toLowerCase())}
                          className="w-4 h-4 rounded border-gray-300"
                        />
                        <span>{fruit}</span>
                      </label>
                    ))}
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={profile.fruits.includes('apricot')}
                        onChange={() => toggleSelection('fruits', 'apricot')}
                        className="w-4 h-4 rounded border-gray-300 accent-[#a67c52]"
                      />
                      <span className="font-medium">Apricot</span>
                    </label>
                    {['Peach', 'Plum', 'Cherry'].map(fruit => (
                      <label key={fruit} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={profile.fruits.includes(fruit.toLowerCase())}
                          onChange={() => toggleSelection('fruits', fruit.toLowerCase())}
                          className="w-4 h-4 rounded border-gray-300"
                        />
                        <span>{fruit}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 flex items-center justify-between">
                    <span>Berry</span>
                    <span className="text-sm font-normal text-gray-500">Stone Fruit</span>
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {['Strawberry', 'Raspberry', 'Blackberry'].map(fruit => (
                      <label key={fruit} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={profile.fruits.includes(fruit.toLowerCase())}
                          onChange={() => toggleSelection('fruits', fruit.toLowerCase())}
                          className="w-4 h-4 rounded border-gray-300"
                        />
                        <span>{fruit}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Citrus</h3>
                  <div className="flex flex-wrap gap-4">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={profile.fruits.includes('orange-zest')}
                        onChange={() => toggleSelection('fruits', 'orange-zest')}
                        className="w-4 h-4 rounded border-gray-300 accent-[#a67c52]"
                      />
                      <span className="font-medium">Orange zest</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={profile.fruits.includes('lemon-zest')}
                        onChange={() => toggleSelection('fruits', 'lemon-zest')}
                        className="w-4 h-4 rounded border-gray-300 accent-[#a67c52]"
                      />
                      <span className="font-medium">Lemon zest</span>
                    </label>
                    {['Grapefruit', 'Pineapple', 'Mango', 'Date', 'Dropefruit'].map(fruit => (
                      <label key={fruit} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={profile.fruits.includes(fruit.toLowerCase())}
                          onChange={() => toggleSelection('fruits', fruit.toLowerCase())}
                          className="w-4 h-4 rounded border-gray-300"
                        />
                        <span>{fruit}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <div className="text-sm text-gray-500 mb-2">STEP 3</div>
              <h2 className="text-2xl font-serif mb-4 flex items-center">
                Other notes <ChevronRight className="w-5 h-5 ml-2" />
              </h2>
            </div>

            <div className="mb-10">
              <div className="text-sm text-gray-500 mb-2">STEP 4</div>
              <h2 className="text-2xl font-serif mb-6">Customise your texture & intensity</h2>

              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <h3 className="font-semibold mb-4">Sweet Notes</h3>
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
                          className="w-4 h-4 rounded border-gray-300 accent-[#a67c52]"
                        />
                        <span className={profile.sweetNotes.includes(item.value) ? 'font-medium' : ''}>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4">Sweet Notes</h3>
                  <div className="space-y-3">
                    {[
                      { value: 'cinnamon', label: 'Cinnamon' },
                      { value: 'clove', label: 'Clove' },
                      { value: 'black-pepper', label: 'Black pepper' },
                      { value: 'nutmeg', label: 'Nutmeg' },
                      { value: 'ginger', label: 'Ginger' },
                      { value: 'cardamom', label: 'Cardamom' }
                    ].map(item => (
                      <label key={item.value} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={profile.spiceNotes.includes(item.value)}
                          onChange={() => toggleSelection('spiceNotes', item.value)}
                          className="w-4 h-4 rounded border-gray-300 accent-[#a67c52]"
                        />
                        <span className={profile.spiceNotes.includes(item.value) ? 'font-medium' : ''}>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4">Oak & Finish Notes</h3>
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
                          className="w-4 h-4 rounded border-gray-300 accent-[#a67c52]"
                        />
                        <span className={profile.oakFinishNotes.includes(item.value) ? 'font-medium' : ''}>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <div className="text-sm text-gray-500 mb-2">STEP 5</div>
              <h2 className="text-2xl font-serif mb-4 flex items-center">
                Finest Finishes <ChevronRight className="w-5 h-5 ml-2" />
              </h2>
              <div className="inline-block bg-[#a67c52] text-white text-xs px-3 py-1 rounded-full mb-6">
                ★ Boldest Choice (BEST)
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { value: 'px-sherry', label: 'PX / Sherry', desc: 'Raisin, Fig, Chocolate', tags: ['Orange', 'Spice'] },
                  { value: 'oloroso-nutty', label: 'Oloroso / Nutty', desc: 'Nutty, Walnut, Toffee', tags: ['Orange', 'Smart'] },
                  { value: 'port-red-fruit', label: 'Port / Red Fruit', desc: 'Berry, Dark Fruit', tags: ['Stacurty', 'sfcy'] },
                  { value: 'wine-cask', label: 'Wine Cask', desc: 'Berry lift, Wine spice', tags: ['Vanilla', 'Spice', 'Toast'] }
                ].map(finish => (
                  <div key={finish.value} className="border-2 border-gray-200 rounded-lg p-4 hover:border-[#a67c52] transition-all cursor-pointer">
                    <div className="w-full h-16 mb-3 flex items-center justify-center bg-gray-100 rounded">
                      <div className="text-3xl">🥃</div>
                    </div>
                    <div className="font-semibold mb-1">{finish.label}</div>
                    <div className="text-xs text-gray-500 mb-2">{finish.desc}</div>
                    <div className="flex flex-wrap gap-1">
                      {finish.tags.map(tag => (
                        <span key={tag} className="text-xs bg-[#a67c52] text-white px-2 py-0.5 rounded">
                          <Check className="w-3 h-3 inline mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-10">
              <div className="text-sm text-gray-500 mb-2">STEP 5</div>
              <h2 className="text-2xl font-serif mb-6 flex items-center">
                Finest Finishes <ChevronRight className="w-5 h-5 ml-2" />
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { value: 'px-sherry', label: 'PX / Sherry', desc: 'Raisin, Fig, Chocolate' },
                  { value: 'oloroso-nutty', label: 'Oloroso / Nutty', desc: 'Nutty, Walnut, Toffee' },
                  { value: 'port-red-fruit', label: 'Port / Red Fruit', desc: 'Berry, Dark Fruit' },
                  { value: 'wine-cask', label: 'Wine Cask', desc: 'Berry lift, Wine spice' },
                  { value: 'virgin-oak-vanilla', label: 'Virgin Oak Vanilla', desc: 'Vanilla, Spice, Toast' }
                ].map(finish => (
                  <label key={finish.value} className="border-2 border-gray-200 rounded-lg p-4 hover:border-[#a67c52] transition-all cursor-pointer">
                    <input
                      type="checkbox"
                      checked={profile.finestFinishes.includes(finish.value)}
                      onChange={() => toggleSelection('finestFinishes', finish.value)}
                      className="mb-3"
                    />
                    <div className="font-semibold mb-1">{finish.label}</div>
                    <div className="text-xs text-gray-500">{finish.desc}</div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-500 mb-2">STEP 4</div>
              <h2 className="text-2xl font-serif mb-4 flex items-center">
                Finest Finishes <ChevronRight className="w-5 h-5 ml-2" />
              </h2>
              <div className="inline-block bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full mb-6">
                ★ Bold Blm-Shox (BEST)
              </div>
            </div>
          </div>

          <div className="w-80 bg-white rounded-xl shadow-sm p-6 h-fit sticky top-6">
            <h3 className="font-semibold text-lg mb-6">Your Flavour Profile</h3>

            <div className="space-y-4 text-sm">
              <div>
                <div className="text-gray-500 mb-1">Direction</div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#a67c52]" />
                  <span className="font-medium">Fruity</span>
                </div>
              </div>

              <div>
                <div className="text-gray-500 mb-1">Fruits</div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#a67c52]" />
                  <span>Apricot, Cherry</span>
                </div>
              </div>

              <div>
                <div className="text-gray-500 mb-1">Sweet</div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#a67c52]" />
                  <span>Honey, Vanilla</span>
                </div>
              </div>

              <div>
                <div className="text-gray-500 mb-1">Spice</div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#a67c52]" />
                  <span>Cinnamon</span>
                </div>
              </div>

              <div>
                <div className="text-gray-500 mb-1">Oak & Finish</div>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-[#a67c52]" />
                    <span>Sherry richness</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-[#a67c52]" />
                    <span>Toasted oak</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-gray-500 mb-1">Texture</div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#a67c52]" />
                  <span className="font-medium">Bold</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onComplete(profile)}
              className="w-full bg-[#a67c52] hover:bg-[#8b6644] text-white px-6 py-3 rounded-lg mt-8 transition-colors font-medium"
            >
              Continue +<br />
              <span className="text-sm font-normal">See Matching Cask Styles</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
