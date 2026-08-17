'use client'

import Link from 'next/link'
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp, 
  Bell, 
  Clock, 
  ShieldCheck, 
  Layers, 
  ChevronRight,
  SlidersHorizontal,
  PackageCheck,
  Flame,
  Terminal
} from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#FAF9F5]">
      {/* Background Tactile Schematics Grid */}
      <div className="absolute inset-0 bg-tactile-grid [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[300px] bg-gradient-to-tr from-[#FAEDE1] via-[#F5D7C0]/40 to-[#E2EEE7]/30 blur-3xl rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Editorial Top Headline */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Industrial Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F2EB] border border-[#E2DEC5] text-[#4A4841] text-xs font-semibold mb-8 shadow-xs hover:border-[#D8D4C7] transition-all cursor-pointer group">
            <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#FAF9F5] text-[#D96B27] border border-[#E2DEC5]">
              BUILD 2.0
            </span>
            <span className="font-medium text-[#2A2925]">Group Buy Radar & Vault Valuation</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#7A766D] group-hover:translate-x-0.5 transition-transform" />
          </div>

          {/* Punchy Editorial Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#181816] leading-[1.1]">
            Stop losing track of your{' '}
            <span className="text-[#D96B27] underline decoration-[#F5D7C0] decoration-wavy decoration-2 underline-offset-8">
              group buys & grails.
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-7 text-lg sm:text-xl text-[#5A574E] max-w-2xl leading-relaxed font-normal">
            No broken spreadsheets or missed Discord pings. KeyWatch tracks 18-month manufacturing stages, hunts aftermarket deals on r/mechmarket, and values your custom keyboard vault in real-time.
          </p>

          {/* Action CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto">
            <Link
              href="/signup"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-bold text-white bg-[#181816] hover:bg-[#D96B27] shadow-tactile hover:shadow-tactile-hover transition-all duration-200 group border border-[#2E2D2A]"
            >
              <span>Start Tracking Free</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#interactive-demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-base font-bold text-[#3A3832] bg-[#FFFFFF] hover:bg-[#F4F2EB] border border-[#E2DEC5] shadow-xs hover:border-[#D8D4C7] transition-all duration-200"
            >
              <span>Explore Interactive Lab</span>
            </a>
          </div>

          {/* Subtle Trust Indicators */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#7A766D]">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2E6349]" />
              100% Free Starter Tier
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D96B27]" />
              PostgreSQL RLS Isolated
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Terminal className="w-3.5 h-3.5 text-[#4A4841]" />
              Zero Maintenance Scrapers
            </span>
          </div>
        </div>

        {/* Live UI Mockup Preview Showcase */}
        <div className="mt-14 sm:mt-18 relative max-w-5xl mx-auto">
          {/* Chamfered Mechanical Frame */}
          <div className="relative rounded-3xl p-2.5 sm:p-3.5 bg-[#EFECE3] border border-[#E2DEC5] shadow-tactile">
            {/* The Main App Window */}
            <div className="rounded-2xl bg-white border border-[#E8E5DA] overflow-hidden shadow-xs">
              
              {/* Window Header */}
              <div className="px-4 py-3 bg-[#F4F2EB] border-b border-[#E8E5DA] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#E48F60]/80 inline-block border border-[#D96B27]/30" />
                    <span className="w-3 h-3 rounded-full bg-[#D8D4C7] inline-block border border-[#CFCAB7]" />
                    <span className="w-3 h-3 rounded-full bg-[#2E6349]/70 inline-block border border-[#2E6349]/30" />
                  </div>
                  <span className="text-xs text-[#7A766D] font-mono ml-2 hidden sm:inline">
                    keywatch.app/dashboard/tracker
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded bg-[#E2EEE7] text-[#1C3E2E] border border-[#C6DDD0] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2E6349] animate-pulse" />
                    TELEMETRY: ONLINE
                  </span>
                </div>
              </div>

              {/* Dashboard Content Mockup */}
              <div className="p-4 sm:p-6 bg-[#FAF9F5] space-y-6">
                
                {/* Stats Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white p-3.5 rounded-xl border border-[#E8E5DA] shadow-xs">
                    <div className="flex items-center justify-between text-[#7A766D] text-xs font-semibold">
                      <span>Tracked Orders</span>
                      <Clock className="w-3.5 h-3.5 text-[#D96B27]" />
                    </div>
                    <div className="text-xl font-black text-[#181816] mt-1 font-mono">6 Active</div>
                    <div className="text-[11px] text-[#2E6349] font-medium mt-0.5">2 in freight transit</div>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-[#E8E5DA] shadow-xs">
                    <div className="flex items-center justify-between text-[#7A766D] text-xs font-semibold">
                      <span>Vault Equity</span>
                      <TrendingUp className="w-3.5 h-3.5 text-[#2E6349]" />
                    </div>
                    <div className="text-xl font-black text-[#181816] mt-1 font-mono">$4,850</div>
                    <div className="text-[11px] text-[#2E6349] font-medium mt-0.5">+24.6% ROI vs MSRP</div>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-[#E8E5DA] shadow-xs">
                    <div className="flex items-center justify-between text-[#7A766D] text-xs font-semibold">
                      <span>Radar Hits</span>
                      <Bell className="w-3.5 h-3.5 text-[#D96B27]" />
                    </div>
                    <div className="text-xl font-black text-[#181816] mt-1 font-mono">3 Matches</div>
                    <div className="text-[11px] text-[#5A574E] font-medium mt-0.5">r/mechmarket live</div>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-[#E8E5DA] shadow-xs">
                    <div className="flex items-center justify-between text-[#7A766D] text-xs font-semibold">
                      <span>Restock Watch</span>
                      <PackageCheck className="w-3.5 h-3.5 text-[#2E6349]" />
                    </div>
                    <div className="text-xl font-black text-[#181816] mt-1 font-mono">TX AP Stabs</div>
                    <div className="text-[11px] text-[#D96B27] font-medium mt-0.5">In Stock at Divinikey</div>
                  </div>
                </div>

                {/* Main GB Tracker Board */}
                <div className="bg-white rounded-xl border border-[#E8E5DA] shadow-xs overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#F4F2EB] bg-[#F9F8F3] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#D96B27]" />
                      <span className="text-xs font-bold text-[#181816] uppercase tracking-wider font-mono">
                        Active Group Buy Lifecycles
                      </span>
                    </div>
                    <span className="text-xs text-[#7A766D] font-mono hidden sm:inline">
                      Proxy: Omnitype / Oblotzky
                    </span>
                  </div>

                  <div className="divide-y divide-[#F4F2EB]">
                    {/* Item 1 */}
                    <div className="p-4 sm:p-4.5 hover:bg-[#FAF9F5] transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#181816]">GMK Botanical R3</span>
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#E2EEE7] text-[#1C3E2E] border border-[#C6DDD0]">
                              KEYCAPS
                            </span>
                            <span className="text-xs text-[#7A766D] font-mono">• ETA: Q3 2026</span>
                          </div>
                          <p className="text-xs text-[#5A574E] mt-0.5">
                            Phase: Color Sample Approved ➔ Tooling & Production Run
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="text-xs font-bold text-[#181816] font-mono">70% COMPLETE</div>
                            <div className="text-[10px] text-[#2E6349] font-medium">On Schedule</div>
                          </div>
                          <span className="px-2.5 py-1 text-xs font-mono font-bold rounded-md bg-[#FAEDE1] text-[#9E3C14] border border-[#F5D7C0]">
                            IN PRODUCTION
                          </span>
                        </div>
                      </div>
                      {/* Custom Warm Copper Progress Bar */}
                      <div className="mt-3 w-full bg-[#EFECE3] h-2 rounded-full overflow-hidden">
                        <div className="bg-[#D96B27] h-full rounded-full w-[70%]" />
                      </div>
                    </div>

                    {/* Item 2 */}
                    <div className="p-4 sm:p-4.5 hover:bg-[#FAF9F5] transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#181816]">Keycult No. 1/65 Rev. 2</span>
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#FAF4DC] text-[#855E16] border border-[#FAF4DC]">
                              CUSTOM BOARD
                            </span>
                            <span className="text-xs text-[#7A766D] font-mono">• DHL Express</span>
                          </div>
                          <p className="text-xs text-[#5A574E] mt-0.5">
                            Phase: Anodization Complete ➔ Out for Courier Delivery
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="text-xs font-bold text-[#181816] font-mono">95% COMPLETE</div>
                            <div className="text-[10px] text-[#2E6349] font-medium">Arriving in 3 days</div>
                          </div>
                          <span className="px-2.5 py-1 text-xs font-mono font-bold rounded-md bg-[#E2EEE7] text-[#1C3E2E] border border-[#C6DDD0]">
                            SHIPPING
                          </span>
                        </div>
                      </div>
                      <div className="mt-3 w-full bg-[#EFECE3] h-2 rounded-full overflow-hidden">
                        <div className="bg-[#2E6349] h-full rounded-full w-[95%]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Radar Match Pill inside mockup */}
                <div className="p-3.5 bg-[#FAEDE1]/80 rounded-xl border border-[#F5D7C0] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#D96B27] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                      <Flame className="w-4 h-4 text-amber-200" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#181816]">
                        ⚡ Instant Radar Alert: GMK Olivia++ Base Kit
                      </div>
                      <div className="text-[11px] text-[#5A574E]">
                        Found on r/mechmarket for <strong className="text-[#1C3E2E] font-bold">$145</strong> (22% below historical average)
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#D96B27] hover:underline hidden sm:inline font-mono">
                    OPEN LISTING ➔
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Mechanical Accents */}
          <div className="absolute -top-5 -right-5 hidden lg:flex items-center gap-2.5 p-3 bg-white rounded-2xl border border-[#E2DEC5] shadow-tactile">
            <div className="w-8 h-8 rounded-xl bg-[#E2EEE7] text-[#1C3E2E] flex items-center justify-center font-bold">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#181816] font-mono">+34% Vault ROI</div>
              <div className="text-[10px] text-[#7A766D]">Geekhack IC Tracked</div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 hidden lg:flex items-center gap-2.5 p-3 bg-white rounded-2xl border border-[#E2DEC5] shadow-tactile">
            <div className="w-8 h-8 rounded-xl bg-[#FAEDE1] text-[#D96B27] flex items-center justify-center font-bold">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#181816] font-mono">Zero Maintenance</div>
              <div className="text-[10px] text-[#7A766D]">PostgreSQL RLS Secured</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
