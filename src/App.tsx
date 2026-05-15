/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Beef, 
  Calculator, 
  TrendingUp, 
  BookOpen, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2,
  Leaf,
  PlusCircle,
  HelpCircle
} from 'lucide-react';
import { calculateNutrition, CowProfile, FormulationResult } from './lib/calculator';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';

// --- Components ---

const Header = () => (
  <header className="py-8 px-6 bg-[#f5f2ed] border-b border-[#e5e1da] relative overflow-hidden">
    <div className="max-w-4xl mx-auto relative z-10">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-amber-600 rounded-xl text-white">
          <Beef size={24} />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-amber-800 opacity-60">
          Sustainable Dairy
        </span>
      </div>
      <h1 className="text-5xl font-serif font-medium tracking-tight text-[#1a1a1a] mb-2 leading-tight">
        Pashu-<span className="italic text-amber-700">Aahar</span>
      </h1>
      <p className="text-[#5a5a40] text-lg max-w-md font-sans">
        Modern nutrition for healthy cattle and higher profits.
      </p>
    </div>
    {/* Decorative element */}
    <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-amber-100 rounded-full blur-3xl opacity-50" />
  </header>
);

const Nav = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const tabs = [
    { id: 'profile', label: 'Calculator', icon: Calculator },
    { id: 'savings', label: 'Savings', icon: TrendingUp },
    { id: 'tips', label: 'Tips', icon: BookOpen },
  ];

  return (
    <nav className="flex bg-white sticky top-0 z-30 border-b border-[#e5e1da] shadow-sm">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          id={`nav-tab-${tab.id}`}
          onClick={() => setActiveTab(tab.id)}
          className={`flex-1 py-4 flex items-center justify-center gap-2 transition-all relative ${
            activeTab === tab.id ? 'text-amber-700 font-medium' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <tab.icon size={18} />
          <span className="text-sm uppercase tracking-wider font-semibold">{tab.label}</span>
          {activeTab === tab.id && (
            <motion.div 
              layoutId="nav-underline"
              className="absolute bottom-0 left-0 right-0 h-1 bg-amber-600" 
            />
          )}
        </button>
      ))}
    </nav>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('profile');
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<CowProfile>({
    breed: 'Jersey',
    weight: 450,
    currentYield: 10,
    targetYield: 12,
  });

  const formulation = useMemo(() => calculateNutrition(profile), [profile]);

  const nextStep = () => setStep(s => Math.min(2, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1a1a1a] font-sans pb-20">
      <Header />
      <Nav activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="max-w-4xl mx-auto p-6">
        <AnimatePresence mode="wait">
          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {step === 1 && (
                <section className="bg-white p-8 rounded-[32px] shadow-sm border border-[#e5e1da]">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-serif font-medium flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-700">1</div>
                      Cow Profile
                    </h2>
                    <div className="text-amber-700 text-sm font-semibold uppercase tracking-widest bg-amber-50 px-4 py-1 rounded-full">
                      Step 1 of 2
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className="block text-sm font-bold uppercase tracking-wider text-gray-400">Breed</label>
                      <div className="grid grid-cols-2 gap-3">
                        {['Jersey', 'HF (Holstein)', 'Desi', 'Sahiwal'].map(b => (
                          <button
                            key={b}
                            id={`breed-select-${b}`}
                            onClick={() => setProfile({ ...profile, breed: b })}
                            className={`px-4 py-3 rounded-2xl text-sm font-medium border-2 transition-all ${
                              profile.breed === b 
                                ? 'border-amber-600 bg-amber-50 text-amber-900' 
                                : 'border-[#f0eee9] hover:border-amber-200'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="block text-sm font-bold uppercase tracking-wider text-gray-400">
                        Weight: <span className="text-amber-700 font-mono">{profile.weight} kg</span>
                      </label>
                      <input 
                        type="range" 
                        min="200" 
                        max="800" 
                        step="10"
                        value={profile.weight}
                        onChange={(e) => setProfile({ ...profile, weight: parseInt(e.target.value) })}
                        className="w-full h-2 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-600"
                      />
                      <div className="flex justify-between text-[10px] text-gray-400 font-mono uppercase tracking-widest">
                        <span>200kg</span>
                        <span>800kg</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="block text-sm font-bold uppercase tracking-wider text-gray-400">
                        Current Milk Yield: <span className="text-amber-700 font-mono">{profile.currentYield} L/day</span>
                      </label>
                      <input 
                        type="range" 
                        min="0" 
                        max="50" 
                        step="1"
                        value={profile.currentYield}
                        onChange={(e) => setProfile({ ...profile, currentYield: parseInt(e.target.value) })}
                        className="w-full h-2 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-600"
                      />
                    </div>

                    <div className="space-y-4">
                      <label className="block text-sm font-bold uppercase tracking-wider text-gray-400">
                        Target Milk Yield: <span className="text-amber-700 font-mono">{profile.targetYield} L/day</span>
                      </label>
                      <input 
                        type="range" 
                        min={profile.currentYield} 
                        max="60" 
                        step="1"
                        value={profile.targetYield}
                        onChange={(e) => setProfile({ ...profile, targetYield: parseInt(e.target.value) })}
                        className="w-full h-2 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-600"
                      />
                    </div>
                  </div>

                  <div className="mt-12 flex justify-end">
                    <button
                      id="btn-next-step"
                      onClick={nextStep}
                      className="flex items-center gap-2 bg-amber-700 text-white px-8 py-4 rounded-2xl font-bold hover:bg-amber-800 transition-all shadow-lg shadow-amber-200"
                    >
                      Calculate Recipe <ChevronRight size={20} />
                    </button>
                  </div>
                </section>
              )}

              {step === 2 && (
                <section className="space-y-6">
                  <div className="bg-white p-8 rounded-[32px] shadow-sm border border-[#e5e1da]">
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-2xl font-serif font-medium flex items-center gap-3">
                        <button onClick={prevStep} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                          <ChevronLeft size={24} />
                        </button>
                        Recipe Generator
                      </h2>
                      <div className="text-amber-700 text-sm font-semibold uppercase tracking-widest bg-amber-50 px-4 py-1 rounded-full">
                        Daily Requirement
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                      <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-[#5a5a40]">Nutrient Breakdown</h3>
                        <div className="p-6 bg-[#faf9f6] rounded-3xl space-y-6 border border-[#f0eee9]">
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                              <span>Crude Protein</span>
                              <span className="text-amber-700">{formulation.nutrients.providedCp} kg / {formulation.nutrients.requiredCp} kg</span>
                            </div>
                            <div className="w-full h-3 bg-white rounded-full overflow-hidden border border-[#f0eee9]">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${Math.min(100, (formulation.nutrients.providedCp / formulation.nutrients.requiredCp) * 100)}%` }}
                                className="h-full bg-amber-500" 
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                              <span>Total Dig. Nutrients (TDN)</span>
                              <span className="text-amber-700">{formulation.nutrients.providedTdn} kg / {formulation.nutrients.requiredTdn} kg</span>
                            </div>
                            <div className="w-full h-3 bg-white rounded-full overflow-hidden border border-[#f0eee9]">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${Math.min(100, (formulation.nutrients.providedTdn / formulation.nutrients.requiredTdn) * 100)}%` }}
                                className="h-full bg-green-600" 
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-amber-700 rounded-3xl p-8 text-white relative overflow-hidden flex flex-col justify-center">
                         <div className="relative z-10">
                            <div className="text-amber-200 text-xs font-bold uppercase tracking-widest mb-2">Daily Saving</div>
                            <div className="text-5xl font-mono font-bold mb-4">₹{formulation.savings.toFixed(0)}</div>
                            <p className="text-amber-100 text-sm opacity-80 leading-relaxed">
                              By mixing this feed at home instead of buying pellets, you save over 40% in costs.
                            </p>
                         </div>
                         <TrendingUp className="absolute -bottom-4 -right-4 w-40 h-40 text-amber-600 opacity-20 pointer-events-none" />
                      </div>
                    </div>

                    <h3 className="text-sm font-bold uppercase tracking-widest text-[#5a5a40] mb-6">Home-Made Feed Mix (Conc.)</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {formulation.recipe.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-5 rounded-3xl border border-[#f0eee9] hover:bg-[#faf9f6] transition-colors">
                          <div className="text-4xl bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm">
                            {item.ingredient.icon}
                          </div>
                          <div>
                            <div className="font-bold text-[#1a1a1a]">{item.ingredient.name}</div>
                            <div className="text-amber-700 font-mono text-xl font-bold">{item.amount} kg</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-12 p-6 bg-green-50 rounded-[32px] border border-green-100 flex items-start gap-4">
                       <CheckCircle2 className="text-green-600 shrink-0 mt-1" size={24} />
                       <div>
                         <h4 className="font-bold text-green-900 mb-1">Preparation Note</h4>
                         <p className="text-green-800 text-sm opacity-90">
                           Soak the oil cake and grains for 4-6 hours before feeding. Mix with sufficient dry fodder (Straw/Bhoosa) and green fodder for best results.
                         </p>
                       </div>
                    </div>
                  </div>
                </section>
              )}
            </motion.div>
          )}

          {activeTab === 'savings' && (
            <motion.div
              key="savings"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white p-8 rounded-[32px] shadow-sm border border-[#e5e1da]"
            >
              <h2 className="text-2xl font-serif font-medium mb-2">Profit Tracking</h2>
              <p className="text-[#5a5a40] mb-8">Compare monthly costs of Homemade vs Commercial pellets.</p>
              
              <div className="h-80 w-full mb-12">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { name: 'Daily', home: formulation.totalCost, market: formulation.marketCost },
                      { name: 'Weekly', home: formulation.totalCost * 7, market: formulation.marketCost * 7 },
                      { name: 'Monthly', home: formulation.totalCost * 30, market: formulation.marketCost * 30 },
                    ]}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0eee9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#8e9299', fontSize: 12, fontWeight: 600, letterSpacing: '0.05em' }}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#8e9299', fontSize: 12, fontVariantNumeric: 'tabular-nums' }}
                    />
                    <Tooltip 
                      cursor={{ fill: 'transparent' }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-white p-4 rounded-2xl shadow-xl border border-[#f0eee9]">
                              <p className="text-xs font-bold uppercase tracking-widest text-[#5a5a40] mb-2">{payload[0].payload.name}</p>
                              <div className="space-y-1">
                                <div className="flex justify-between gap-8 text-sm">
                                  <span className="text-gray-400">Home-made</span>
                                  <span className="font-bold font-mono">₹{payload[0].value}</span>
                                </div>
                                <div className="flex justify-between gap-8 text-sm">
                                  <span className="text-gray-400">Market</span>
                                  <span className="font-bold font-mono">₹{payload[1].value}</span>
                                </div>
                                <div className="pt-2 border-t mt-2 flex justify-between gap-8 text-sm font-bold text-green-600">
                                  <span>Total Savings</span>
                                  <span className="font-mono">₹{(payload[1].value as number - (payload[0].value as number)).toFixed(0)}</span>
                                </div>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="home" radius={[8, 8, 0, 0]} barSize={40}>
                      {[{ name: 'Daily' }, { name: 'Weekly' }, { name: 'Monthly' }].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill="#b45309" />
                      ))}
                    </Bar>
                    <Bar dataKey="market" radius={[8, 8, 0, 0]} barSize={40}>
                      {[{ name: 'Daily' }, { name: 'Weekly' }, { name: 'Monthly' }].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill="#e5e7eb" />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-3 gap-6">
                 {[
                   { label: 'Daily', value: formulation.savings, color: 'amber' },
                   { label: 'Weekly', value: formulation.savings * 7, color: 'amber' },
                   { label: 'Monthly', value: formulation.savings * 30, color: 'green' },
                 ].map((item, idx) => (
                   <div key={idx} className={`p-6 rounded-3xl border ${item.color === 'green' ? 'bg-green-50 border-green-100' : 'bg-[#faf9f6] border-[#f0eee9]'}`}>
                      <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400 mb-1">{item.label}</div>
                      <div className={`text-2xl font-mono font-bold ${item.color === 'green' ? 'text-green-700' : 'text-amber-700'}`}>
                        ₹{item.value.toFixed(0)}
                      </div>
                   </div>
                 ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'tips' && (
            <motion.div
              key="tips"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-serif font-medium mb-6">Veterinary Wisdom</h2>
              <div className="grid gap-6">
                {[
                  {
                    title: 'Self-Reliance: Farm-Grown Feed',
                    desc: 'Small farmers save up to ₹15,000 per cow annually by switching from industrial pellets to home-grown maize and local oil cakes.',
                    icon: Leaf,
                    color: 'orange'
                  },
                  {
                    title: 'Clean Water = More Milk',
                    desc: 'A dairy cow needs 3-5 liters of water for every liter of milk produced. Ensure 24/7 access to clean water.',
                    icon: Leaf,
                    color: 'blue'
                  },
                  {
                    title: 'Mineral Mixture is Non-Negotiable',
                    desc: 'Adding 50g-100g of mineral mixture daily prevents diseases and ensures consistent calving every year.',
                    icon: PlusCircle,
                    color: 'amber'
                  },
                  {
                    title: 'Green Fodder Hygiene',
                    desc: 'Always chaff forage (silage or green grass) to 2-3cm pieces to improve digestibility and reduce waste.',
                    icon: HelpCircle,
                    color: 'green'
                  },
                  {
                    title: 'Hygiene & Udder Health',
                    desc: 'Clean the udder with potassium permanganate solution before and after milking to prevent mastitis.',
                    icon: CheckCircle2,
                    color: 'emerald'
                  }
                ].map((tip, idx) => (
                  <motion.div 
                    whileHover={{ x: 10 }}
                    key={idx} 
                    className="group bg-white p-6 rounded-[32px] border border-[#e5e1da] flex gap-6 cursor-pointer"
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-${tip.color}-50 flex items-center justify-center text-${tip.color}-600 group-hover:scale-110 transition-transform`}>
                      <tip.icon size={28} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-2">{tip.title}</h3>
                      <p className="text-gray-500 leading-relaxed text-sm">
                        {tip.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Persistent CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#e5e1da] py-4 px-6 md:hidden">
         <button className="w-full bg-amber-700 text-white rounded-2xl py-4 font-bold flex items-center justify-center gap-2">
            <Calculator size={20} />
            Recalculate Yield
         </button>
      </div>
    </div>
  );
}
