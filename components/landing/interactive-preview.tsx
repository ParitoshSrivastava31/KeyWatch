'use client'

import { useState } from 'react'
import { 
  ShoppingCart, 
  Radio, 
  TrendingUp, 
  Sliders, 
  Check, 
  Clock, 
  Volume2,
  Package,
  Layers,
  Flame,
  Terminal
} from 'lucide-react'

export function InteractivePreview() {
  const [activeTab, setActiveTab] = useState<'tracker' | 'radar' | 'vault' | 'acoustics'>('tracker')
  
  // Interactive Radar State
  const [selectedKeyword, setSelectedKeyword] = useState('Keycult')

  // Interactive Switch State
  const [selectedSwitch, setSelectedSwitch] = useState<'linear' | 'tactile' | 'clicky'>('linear')

  return (
    <section id="interactive-demo" className="py-24 bg-[#F4F2EB] border-y border-[#E2DEC5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#E2DEC5] text-[#4A4841] text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <Terminal className="w-3.5 h-3.5 text-[#D96B27]" />
            INTERACTIVE SYSTEM SANDBOX
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181816] tracking-tight">
            Test-drive the KeyWatch Command Center
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#5A574E]">
            Toggle between live modules below to experience how KeyWatch tracks stages, scours aftermarket listings, and catalogs builds.
          </p>
        </div>

        {/* Tab Selection Bar */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 bg-[#FAF9F5] rounded-2xl border border-[#E2DEC5] shadow-xs max-w-full overflow-x-auto">
            <button
              onClick={() => setActiveTab('tracker')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-150 whitespace-nowrap ${
                activeTab === 'tracker'
                  ? 'bg-[#181816] text-[#FAF9F5] shadow-xs'
                  : 'text-[#5A574E] hover:text-[#181816] hover:bg-[#EFECE3]'
              }`}
            >
              <ShoppingCart className="w-4 h-4 text-[#D96B27]" />
              <span>Group Buy Tracker</span>
            </button>

            <button
              onClick={() => setActiveTab('radar')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-150 whitespace-nowrap ${
                activeTab === 'radar'
                  ? 'bg-[#181816] text-[#FAF9F5] shadow-xs'
                  : 'text-[#5A574E] hover:text-[#181816] hover:bg-[#EFECE3]'
              }`}
            >
              <Radio className="w-4 h-4 text-[#D96B27]" />
              <span>Market Radar</span>
            </button>

            <button
              onClick={() => setActiveTab('vault')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-150 whitespace-nowrap ${
                activeTab === 'vault'
                  ? 'bg-[#181816] text-[#FAF9F5] shadow-xs'
                  : 'text-[#5A574E] hover:text-[#181816] hover:bg-[#EFECE3]'
              }`}
            >
              <TrendingUp className="w-4 h-4 text-[#2E6349]" />
              <span>Vault Valuation</span>
            </button>

            <button
              onClick={() => setActiveTab('acoustics')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-150 whitespace-nowrap ${
                activeTab === 'acoustics'
                  ? 'bg-[#181816] text-[#FAF9F5] shadow-xs'
                  : 'text-[#5A574E] hover:text-[#181816] hover:bg-[#EFECE3]'
              }`}
            >
              <Sliders className="w-4 h-4 text-[#855E16]" />
              <span>Switch & Spec Lab</span>
            </button>
          </div>
        </div>

        {/* Interactive Tab Panels */}
        <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-[#E8E5DA] shadow-tactile overflow-hidden">
          
          {/* TAB 1: GROUP BUY TRACKER */}
          {activeTab === 'tracker' && (
            <div className="p-6 sm:p-8 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#F4F2EB]">
                <div>
                  <h3 className="text-xl font-bold text-[#181816]">Active Group Buys & Timelines</h3>
                  <p className="text-xs sm:text-sm text-[#5A574E] mt-0.5 font-mono">
                    Real-time status tracking with vendor updates, sample approvals, and freight telemetry.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold px-3 py-1 bg-[#E2EEE7] text-[#1C3E2E] rounded-md border border-[#C6DDD0]">
                    4 MONITORED ORDERS
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                {/* GB Card 1 */}
                <div className="p-5 rounded-2xl border border-[#E8E5DA] bg-[#FAF9F5] hover:border-[#D8D4C7] transition-all">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#FAEDE1] text-[#9E3C14] border border-[#F5D7C0]">
                        KEYCAPS
                      </span>
                      <h4 className="text-base font-bold text-[#181816] mt-1.5">GMK Botanical R3</h4>
                      <p className="text-xs text-[#7A766D] font-mono">Vendor: Omnitype • Order #88219</p>
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#FAEDE1] text-[#9E3C14] border border-[#F5D7C0]">
                      IN PRODUCTION
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs font-mono text-[#5A574E] mb-1.5">
                      <span>Tooling & Plastic Molding</span>
                      <span className="font-bold text-[#181816]">70%</span>
                    </div>
                    <div className="w-full bg-[#EFECE3] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#D96B27] h-full rounded-full w-[70%]" />
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E8E5DA] flex items-center justify-between text-xs font-mono text-[#7A766D]">
                    <span>Est. Delivery: <strong className="text-[#181816]">Q3 2026</strong></span>
                    <span className="text-[#2E6349] font-bold">On Schedule</span>
                  </div>
                </div>

                {/* GB Card 2 */}
                <div className="p-5 rounded-2xl border border-[#E8E5DA] bg-[#FAF9F5] hover:border-[#D8D4C7] transition-all">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#FAF4DC] text-[#855E16] border border-[#FAF4DC]">
                        CUSTOM BOARD
                      </span>
                      <h4 className="text-base font-bold text-[#181816] mt-1.5">Keycult No. 1/65 Rev. 2</h4>
                      <p className="text-xs text-[#7A766D] font-mono">Vendor: Keycult Studio • Spot #44</p>
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#E2EEE7] text-[#1C3E2E] border border-[#C6DDD0]">
                      SHIPPING
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs font-mono text-[#5A574E] mb-1.5">
                      <span>Courier Transit</span>
                      <span className="font-bold text-[#181816]">95%</span>
                    </div>
                    <div className="w-full bg-[#EFECE3] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#2E6349] h-full rounded-full w-[95%]" />
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E8E5DA] flex items-center justify-between text-xs font-mono text-[#7A766D]">
                    <span>Carrier: <strong className="text-[#181816]">DHL Express</strong></span>
                    <span className="text-[#D96B27] font-bold">Out for Delivery</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: AFTERMARKET RADAR */}
          {activeTab === 'radar' && (
            <div className="p-6 sm:p-8 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#F4F2EB]">
                <div>
                  <h3 className="text-xl font-bold text-[#181816]">Aftermarket Radar Scanner</h3>
                  <p className="text-xs sm:text-sm text-[#5A574E] mt-0.5 font-mono">
                    Select a monitored keyword below or test how our instant matching engine identifies grail listings.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold px-3 py-1 bg-[#FAEDE1] text-[#9E3C14] rounded-md border border-[#F5D7C0]">
                    INSTANT WEBHOOKS
                  </span>
                </div>
              </div>

              {/* Keyword Filter Pills */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#7A766D] mr-2">RADAR TARGETS:</span>
                {['Keycult', 'GMK Olivia', 'Geon F1-8X', 'Boba U4T', 'Singa Kohaku'].map((kw) => (
                  <button
                    key={kw}
                    onClick={() => setSelectedKeyword(kw)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all ${
                      selectedKeyword === kw
                        ? 'bg-[#181816] text-white border-[#181816] shadow-xs'
                        : 'bg-[#FAF9F5] text-[#5A574E] border-[#E8E5DA] hover:bg-[#EFECE3]'
                    }`}
                  >
                    {kw}
                  </button>
                ))}
              </div>

              {/* Simulated Hits List */}
              <div className="mt-6 space-y-3">
                <div className="p-4 rounded-2xl border border-[#F5D7C0] bg-[#FAEDE1]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#D96B27] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs">
                      <Flame className="w-5 h-5 text-amber-200" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#181816]">
                          [US-CA] [H] {selectedKeyword} 1/65 Commission (Navy / Brass) [W] PayPal
                        </span>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#E2EEE7] text-[#1C3E2E] border border-[#C6DDD0]">
                          98% MATCH
                        </span>
                      </div>
                      <p className="text-xs text-[#7A766D] font-mono mt-1">
                        Source: <strong className="text-[#181816]">r/mechmarket</strong> • 38 Confirmed Trades • 8 mins ago
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <div className="text-right">
                      <div className="text-sm font-black text-[#181816] font-mono">$1,350</div>
                      <div className="text-[10px] text-[#2E6349] font-bold font-mono">-15% under avg</div>
                    </div>
                    <span className="px-3 py-1.5 bg-[#181816] hover:bg-[#D96B27] text-white text-xs font-mono font-bold rounded-lg shadow-xs cursor-pointer transition-colors">
                      OPEN POST
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-[#E8E5DA] bg-[#FAF9F5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#EFECE3] text-[#4A4841] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Radio className="w-4 h-4 text-[#D96B27]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#181816]">
                          [EU-DE] [H] BNIB {selectedKeyword} Base Kit + Spacebars [W] Revolut
                        </span>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#EFECE3] text-[#4A4841]">
                          MATCH
                        </span>
                      </div>
                      <p className="text-xs text-[#7A766D] font-mono mt-1">
                        Source: <strong className="text-[#181816]">Geekhack Classifieds</strong> • 2 hours ago
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <div className="text-right">
                      <div className="text-sm font-black text-[#181816] font-mono">€160</div>
                      <div className="text-[10px] text-[#7A766D] font-mono">Market Average</div>
                    </div>
                    <span className="px-3 py-1.5 bg-white hover:bg-[#EFECE3] text-[#181816] text-xs font-mono font-bold rounded-lg border border-[#E2DEC5] cursor-pointer">
                      INSPECT
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: VAULT VALUATION */}
          {activeTab === 'vault' && (
            <div className="p-6 sm:p-8 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#F4F2EB]">
                <div>
                  <h3 className="text-xl font-bold text-[#181816]">Collection Portfolio & ROI</h3>
                  <p className="text-xs sm:text-sm text-[#5A574E] mt-0.5 font-mono">
                    Live valuation tracking comparing initial acquisition costs with verified secondary market sales.
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-[#181816] font-mono">$5,820.00</span>
                  <div className="text-xs font-mono font-bold text-[#2E6349]">+29.3% Overall ROI</div>
                </div>
              </div>

              {/* Table */}
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-[#E8E5DA] text-[#7A766D] font-bold">
                      <th className="pb-3">ITEM NAME</th>
                      <th className="pb-3">CATEGORY</th>
                      <th className="pb-3">PAID (MSRP)</th>
                      <th className="pb-3">EST. MARKET VALUE</th>
                      <th className="pb-3 text-right">APPRECIATION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4F2EB]">
                    <tr>
                      <td className="py-3.5 font-bold text-[#181816]">Singa Kohaku R2 (British Racing Green)</td>
                      <td className="py-3.5 text-[#5A574E]">Custom 65% Board</td>
                      <td className="py-3.5 text-[#7A766D]">$510.00</td>
                      <td className="py-3.5 font-bold text-[#181816]">$1,450.00</td>
                      <td className="py-3.5 text-right font-bold text-[#2E6349]">+184.3%</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 font-bold text-[#181816]">GMK Olivia++ Dark Base</td>
                      <td className="py-3.5 text-[#5A574E]">Keycaps</td>
                      <td className="py-3.5 text-[#7A766D]">$135.00</td>
                      <td className="py-3.5 font-bold text-[#181816]">$220.00</td>
                      <td className="py-3.5 text-right font-bold text-[#2E6349]">+62.9%</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 font-bold text-[#181816]">Geonworks F1-8X V2 Raw Aluminum</td>
                      <td className="py-3.5 text-[#5A574E]">TKL Custom Board</td>
                      <td className="py-3.5 text-[#7A766D]">$460.00</td>
                      <td className="py-3.5 font-bold text-[#181816]">$580.00</td>
                      <td className="py-3.5 text-right font-bold text-[#2E6349]">+26.1%</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 font-bold text-[#181816]">Rubrehose BBW Artisan (OG Gray)</td>
                      <td className="py-3.5 text-[#5A574E]">Resin Artisan</td>
                      <td className="py-3.5 text-[#7A766D]">$75.00</td>
                      <td className="py-3.5 font-bold text-[#181816]">$350.00</td>
                      <td className="py-3.5 text-right font-bold text-[#2E6349]">+366.7%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: SWITCH & ACOUSTIC LAB */}
          {activeTab === 'acoustics' && (
            <div className="p-6 sm:p-8 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#F4F2EB]">
                <div>
                  <h3 className="text-xl font-bold text-[#181816]">Switch & Acoustic Spec Simulator</h3>
                  <p className="text-xs sm:text-sm text-[#5A574E] mt-0.5 font-mono">
                    Configure plate materials, lube recipes, and acoustic profiles for every custom build in your vault.
                  </p>
                </div>
                {/* Switch Type Buttons */}
                <div className="flex items-center gap-1.5 p-1 bg-[#F4F2EB] rounded-xl border border-[#E2DEC5]">
                  <button
                    onClick={() => setSelectedSwitch('linear')}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                      selectedSwitch === 'linear'
                        ? 'bg-white text-[#D96B27] shadow-xs'
                        : 'text-[#5A574E] hover:text-[#181816]'
                    }`}
                  >
                    LINEAR
                  </button>
                  <button
                    onClick={() => setSelectedSwitch('tactile')}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                      selectedSwitch === 'tactile'
                        ? 'bg-white text-[#D96B27] shadow-xs'
                        : 'text-[#5A574E] hover:text-[#181816]'
                    }`}
                  >
                    TACTILE
                  </button>
                  <button
                    onClick={() => setSelectedSwitch('clicky')}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                      selectedSwitch === 'clicky'
                        ? 'bg-white text-[#D96B27] shadow-xs'
                        : 'text-[#5A574E] hover:text-[#181816]'
                    }`}
                  >
                    CLICKY
                  </button>
                </div>
              </div>

              {/* Spec Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DA]">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#7A766D]">
                    [RECOMMENDED SWITCH]
                  </span>
                  <div className="text-base font-bold text-[#181816] mt-1">
                    {selectedSwitch === 'linear' && 'Cherry MX Hyperglide Black'}
                    {selectedSwitch === 'tactile' && 'Gazzew Boba U4T (62g)'}
                    {selectedSwitch === 'clicky' && 'ZealPC Clickiez (40g/75g)'}
                  </div>
                  <p className="text-xs text-[#5A574E] mt-2 leading-relaxed">
                    {selectedSwitch === 'linear' && 'Smooth broken-in glide with a deep, full-bodied bottom-out sound.'}
                    {selectedSwitch === 'tactile' && 'Prominent D-shaped tactile bump with sharp, crisp mechanical feedback.'}
                    {selectedSwitch === 'clicky' && 'Capacitive click leaf with immense tactile intensity and satisfying resonance.'}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DA]">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#7A766D]">
                    [LUBE RECIPE & MOD]
                  </span>
                  <div className="text-base font-bold text-[#181816] mt-1">
                    {selectedSwitch === 'linear' && 'Krytox 205g0 + GPL 105'}
                    {selectedSwitch === 'tactile' && 'TriboSys 3204 (Stem Rails)'}
                    {selectedSwitch === 'clicky' && 'Dry or Stem Rails Only'}
                  </div>
                  <p className="text-xs text-[#5A574E] mt-2 leading-relaxed">
                    {selectedSwitch === 'linear' && 'Stem rails + bottom housing: 205g0. Springs bag-lubed with GPL 105.'}
                    {selectedSwitch === 'tactile' && 'Light coating on slider rails. Preserves tactile bump sharpness.'}
                    {selectedSwitch === 'clicky' && 'Do not grease click leaf to maintain clean acoustic click sound.'}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E8E5DA]">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#7A766D]">
                    [ACOUSTIC PROFILE]
                  </span>
                  <div className="text-base font-bold text-[#D96B27] mt-1 flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-[#D96B27]" />
                    {selectedSwitch === 'linear' && 'Deep Creamy "Thock"'}
                    {selectedSwitch === 'tactile' && 'Sharp Poppy "Clack"'}
                    {selectedSwitch === 'clicky' && 'Resonant Crisp "Snap"'}
                  </div>
                  <p className="text-xs text-[#5A574E] mt-2 leading-relaxed">
                    Pair with {selectedSwitch === 'linear' ? 'POM or PC half-plate' : 'FR4 or Aluminum top mount'} for balanced acoustic resonance.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  )
}
