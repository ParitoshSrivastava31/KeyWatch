'use client'

import { Compass, Box, BellRing, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react'

export function CollectorJourney() {
  const steps = [
    {
      num: '01',
      title: 'Discover & Log Interest Checks',
      description: 'Track emerging projects on Geekhack, Reddit, and Discord. Bookmark promising ICs and auto-track vendor announcements with zero effort.',
      badge: 'GEEKHACK & REDDIT',
      icon: Compass,
      bg: 'bg-[#FAEDE1]',
      text: 'text-[#D96B27]',
      border: 'border-[#F5D7C0]',
    },
    {
      num: '02',
      title: 'Join Group Buy & Record Orders',
      description: 'Store order numbers, vendor links, add-ons (extra solder PCBs, brass weights, artisan collabs), and estimated ship dates in your clean dashboard.',
      badge: 'ORDER TRACKING',
      icon: Box,
      bg: 'bg-[#F4F2EB]',
      text: 'text-[#181816]',
      border: 'border-[#E2DEC5]',
    },
    {
      num: '03',
      title: 'Monitor Production & Freight',
      description: 'Receive real-time phase updates as factory tooling begins, color samples get approved, and bulk ocean containers clear customs.',
      badge: 'TELEMETRY',
      icon: BellRing,
      bg: 'bg-[#FAF4DC]',
      text: 'text-[#855E16]',
      border: 'border-[#FAF4DC]',
    },
    {
      num: '04',
      title: 'Build, Catalog & Value in Vault',
      description: 'Log switches, lube specs, plate materials, and track how your custom boards and artisans appreciate in secondary market value over time.',
      badge: 'VAULT PORTFOLIO',
      icon: Sparkles,
      bg: 'bg-[#E2EEE7]',
      text: 'text-[#1C3E2E]',
      border: 'border-[#C6DDD0]',
    },
  ]

  return (
    <section className="py-24 bg-[#FAF9F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F2EB] border border-[#E2DEC5] text-[#4A4841] text-xs font-mono font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D96B27]" />
            THE COLLECTOR&apos;S ROADMAP
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181816] tracking-tight">
            How KeyWatch tames the 18-month waiting game.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A574E]">
            From the initial IC render to your final desk setup, KeyWatch gives you total clarity over your orders, deliveries, and collection equity.
          </p>
        </div>

        {/* 4 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="relative p-6 sm:p-7 rounded-3xl bg-white border border-[#E8E5DA] shadow-tactile hover:shadow-tactile-hover transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Step number and icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 rounded-2xl ${step.bg} ${step.text} border ${step.border} flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform`}>
                    <step.icon className="w-6 h-6" />
                  </div>
                  <span className="text-2xl font-black text-[#D8D4C7] font-mono">
                    {step.num}
                  </span>
                </div>

                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#FAF9F5] border border-[#E8E5DA] text-[#5A574E]">
                  {step.badge}
                </span>

                <h3 className="text-lg font-bold text-[#181816] mt-4 tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-[#5A574E] text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F4F2EB] flex items-center gap-1.5 text-xs font-mono font-bold text-[#2E6349]">
                <CheckCircle2 className="w-4 h-4 text-[#2E6349]" />
                <span>Zero Spreadsheets</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
