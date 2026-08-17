'use client'

import { 
  ShoppingCart, 
  Package, 
  TrendingUp, 
  Sliders, 
  CheckCircle2,
  Radio,
  Sparkles,
  SlidersHorizontal
} from 'lucide-react'

export function FeaturesBento() {
  return (
    <section id="features" className="py-24 bg-[#FAF9F5] border-t border-[#E8E4D8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F2EB] text-[#4A4841] text-xs font-mono font-bold uppercase tracking-wider mb-4 border border-[#E2DEC5]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D96B27]" />
            ENGINEERED FOR KEYBOARD COLLECTORS
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181816] tracking-tight">
            Every tool required to master the custom hobby.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A574E]">
            Designed to eliminate the chaos of 18-month lead times, missed aftermarket drops, and forgotten invoices.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-6">
          
          {/* Bento Item 1: Group Buy Lifecycle Tracker (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E5DA] shadow-tactile hover:shadow-tactile-hover transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAEDE1] border border-[#F5D7C0] flex items-center justify-center text-[#D96B27] shadow-xs">
                  <ShoppingCart className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-md bg-[#F4F2EB] text-[#4A4841] border border-[#E2DEC5]">
                  [01] LIFECYCLE ENGINE
                </span>
              </div>
              <h3 className="text-2xl font-bold text-[#181816] tracking-tight">
                Full Lifecycle Group Buy Management
              </h3>
              <p className="mt-2 text-[#5A574E] text-sm sm:text-base leading-relaxed">
                Track every stage from early Geekhack Interest Checks (IC) through color matching, mold tooling, ocean freight customs, and doorstep delivery.
              </p>
            </div>

            {/* Visual Stepper */}
            <div className="mt-6 p-4 sm:p-5 bg-[#FAF9F5] rounded-2xl border border-[#E8E5DA]">
              <div className="flex items-center justify-between text-xs font-mono mb-3">
                <span className="font-bold text-[#181816]">TGR Jane V2 CE (Re-issue)</span>
                <span className="text-[#D96B27] font-bold">STAGE 03 / 05</span>
              </div>
              {/* Stepper Pills */}
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2 text-center text-[10px] sm:text-xs font-mono">
                <div className="py-2 px-1 rounded-lg bg-[#E2EEE7] text-[#1C3E2E] border border-[#C6DDD0] flex flex-col items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 mb-1 text-[#2E6349]" />
                  <span>IC VOTE</span>
                </div>
                <div className="py-2 px-1 rounded-lg bg-[#E2EEE7] text-[#1C3E2E] border border-[#C6DDD0] flex flex-col items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 mb-1 text-[#2E6349]" />
                  <span>GB OPEN</span>
                </div>
                <div className="py-2 px-1 rounded-lg bg-[#181816] text-white shadow-xs font-bold flex flex-col items-center">
                  <Radio className="w-3.5 h-3.5 mb-1 text-[#D96B27] animate-pulse" />
                  <span>TOOLING</span>
                </div>
                <div className="py-2 px-1 rounded-lg bg-[#F4F2EB] text-[#7A766D] border border-[#E2DEC5] flex flex-col items-center">
                  <span className="w-3.5 h-3.5 mb-1 flex items-center justify-center font-bold">4</span>
                  <span>FREIGHT</span>
                </div>
                <div className="py-2 px-1 rounded-lg bg-[#F4F2EB] text-[#7A766D] border border-[#E2DEC5] flex flex-col items-center">
                  <span className="w-3.5 h-3.5 mb-1 flex items-center justify-center font-bold">5</span>
                  <span>SHIPPED</span>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-[#7A766D] pt-2 border-t border-[#E8E5DA] font-mono">
                <span>Proxy: <strong className="text-[#181816]">Monokei</strong></span>
                <span>Fulfillment: Q4 2026</span>
              </div>
            </div>
          </div>

          {/* Bento Item 2: Market Radar (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E5DA] shadow-tactile hover:shadow-tactile-hover transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAEDE1] border border-[#F5D7C0] flex items-center justify-center text-[#D96B27] shadow-xs">
                  <Radio className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-md bg-[#FAEDE1] text-[#9E3C14] border border-[#F5D7C0]">
                  [02] RADAR
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#181816] tracking-tight">
                Aftermarket Keyword Radar
              </h3>
              <p className="mt-2 text-[#5A574E] text-sm leading-relaxed">
                Set custom keyword triggers for grails. Get notified the instant someone lists them on r/mechmarket or Geekhack.
              </p>
            </div>

            {/* Live Alert Simulation */}
            <div className="mt-6 space-y-2.5">
              <div className="p-3 bg-[#FAF9F5] rounded-xl border border-[#E8E5DA] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#2E6349] animate-ping" />
                  <div>
                    <div className="text-xs font-bold text-[#181816]">[WTS] Keycult 1/65 Rev. 2</div>
                    <div className="text-[10px] text-[#7A766D] font-mono">Listed 4m ago • $1,250</div>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold text-[#1C3E2E] bg-[#E2EEE7] px-2 py-0.5 rounded border border-[#C6DDD0]">
                  98% MATCH
                </span>
              </div>

              <div className="p-3 bg-[#FAF9F5]/70 rounded-xl border border-[#E8E5DA]/60 flex items-center justify-between gap-2 opacity-75">
                <div className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#D8D4C7]" />
                  <div>
                    <div className="text-xs font-semibold text-[#5A574E]">[WTS] GMK Bento R2</div>
                    <div className="text-[10px] text-[#7A766D] font-mono">Listed 2h ago • $130</div>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold text-[#7A766D] bg-[#F4F2EB] px-2 py-0.5 rounded">
                  SAVED
                </span>
              </div>
            </div>
          </div>

          {/* Bento Item 3: Vault Valuation (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E5DA] shadow-tactile hover:shadow-tactile-hover transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#E2EEE7] border border-[#C6DDD0] flex items-center justify-center text-[#2E6349] shadow-xs">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-md bg-[#E2EEE7] text-[#1C3E2E] border border-[#C6DDD0]">
                  [03] PORTFOLIO
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#181816] tracking-tight">
                Vault Valuation & ROI
              </h3>
              <p className="mt-2 text-[#5A574E] text-sm leading-relaxed">
                Log purchase price vs real secondary market value. Track custom board appreciation over time.
              </p>
            </div>

            <div className="mt-6 p-4 bg-[#FAF9F5] rounded-2xl border border-[#E8E5DA]">
              <div className="flex items-center justify-between font-mono">
                <span className="text-xs text-[#7A766D]">TOTAL VAULT EQUITY</span>
                <span className="text-xs font-bold text-[#2E6349]">+31.2% Gain</span>
              </div>
              <div className="text-2xl font-black text-[#181816] mt-1 font-mono">$6,240.00</div>
              <div className="mt-3 pt-3 border-t border-[#E8E5DA] flex items-center justify-between text-xs text-[#5A574E] font-mono">
                <span>14 Boards</span>
                <span>32 Keycaps</span>
                <span>18 Artisans</span>
              </div>
            </div>
          </div>

          {/* Bento Item 4: Restock Watchdog (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E5DA] shadow-tactile hover:shadow-tactile-hover transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F4F2EB] border border-[#E2DEC5] flex items-center justify-center text-[#181816] shadow-xs">
                  <Package className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-md bg-[#F4F2EB] text-[#4A4841] border border-[#E2DEC5]">
                  [04] RESTOCK
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#181816] tracking-tight">
                Vendor Restock Watchdog
              </h3>
              <p className="mt-2 text-[#5A574E] text-sm leading-relaxed">
                Monitor out-of-stock switches, lube, solder PCBs, and stabilizers across trusted regional storefronts.
              </p>
            </div>

            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-between p-2.5 bg-[#FAF9F5] rounded-xl border border-[#E8E5DA] text-xs">
                <span className="font-bold text-[#181816]">TX AP Stabilizers (1.6mm)</span>
                <span className="px-2 py-0.5 rounded bg-[#E2EEE7] text-[#1C3E2E] text-[10px] font-mono font-bold">
                  IN STOCK (Divinikey)
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-[#FAF9F5] rounded-xl border border-[#E8E5DA] text-xs">
                <span className="font-bold text-[#181816]">Krytox GPL 205g0 (10g)</span>
                <span className="px-2 py-0.5 rounded bg-[#E2EEE7] text-[#1C3E2E] text-[10px] font-mono font-bold">
                  IN STOCK (CannonKeys)
                </span>
              </div>
            </div>
          </div>

          {/* Bento Item 5: Sound & Build Spec Archive (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E5DA] shadow-tactile hover:shadow-tactile-hover transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF4DC] border border-[#FAF4DC] flex items-center justify-center text-[#855E16] shadow-xs">
                  <Sliders className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-md bg-[#FAF4DC] text-[#855E16] border border-[#FAF4DC]">
                  [05] ARCHIVE
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#181816] tracking-tight">
                Build Specs & Acoustics
              </h3>
              <p className="mt-2 text-[#5A574E] text-sm leading-relaxed">
                Log plate materials (POM, Brass, FR4), spring weight mods, foam configs, and sound test links for every board.
              </p>
            </div>

            <div className="mt-6 p-3.5 bg-[#FAF9F5] rounded-2xl border border-[#E8E5DA] flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-[#181816]">Geonworks F1-8X</div>
                <div className="text-[11px] text-[#7A766D] font-mono">Cherry MX Black • 62g TX • Plateless O-Ring</div>
              </div>
              <span className="text-[10px] font-mono font-bold text-[#D96B27] bg-[#FAEDE1] px-2 py-1 rounded-md border border-[#F5D7C0]">
                ACOUSTIC LOGGED
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
