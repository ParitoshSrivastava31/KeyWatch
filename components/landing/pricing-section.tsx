'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react'

export function PricingSection() {
  const [annual, setAnnual] = useState(false)

  const plans = [
    {
      name: 'Free Starter',
      badge: 'ZERO COMMITMENT',
      description: 'For casual enthusiasts tracking their first few custom keyboard builds.',
      price: '$0',
      period: 'forever',
      highlighted: false,
      cta: 'Get Started Free',
      ctaHref: '/signup',
      features: [
        'Up to 5 Active Group Buy Lifecycles',
        '2 Monitored Aftermarket Keywords',
        'Vault Inventory (up to 10 items)',
        'Standard Group Buy Status Tracking',
        'Geekhack & Reddit IC Tracker',
        'Community Discord Access',
      ],
    },
    {
      name: 'Enthusiast',
      badge: 'MOST POPULAR',
      description: 'For active collectors hunting grails, tracking multiple GBs, and analyzing portfolio ROI.',
      price: annual ? '$3.20' : '$4',
      period: 'per month',
      subtext: annual ? 'Billed annually ($38/yr)' : 'Billed monthly',
      highlighted: true,
      cta: 'Start 14-Day Free Trial',
      ctaHref: '/signup',
      features: [
        'Unlimited Group Buy & IC Tracking',
        '15 Aftermarket Radar Keywords',
        'Instant Push & Webhook Alerts',
        'Full Vault Valuation & ROI Analytics',
        'Storefront Restock Watchdog (5 targets)',
        'Switch Mod & Acoustic Profile Archive',
        'Priority Vendor Status Updates',
      ],
    },
    {
      name: 'Collector Pro',
      badge: 'STUDIOS & DESIGNERS',
      description: 'For studio builders, power traders, and IC runners needing unlimited monitoring & exports.',
      price: annual ? '$7.20' : '$9',
      period: 'per month',
      subtext: annual ? 'Billed annually ($86/yr)' : 'Billed monthly',
      highlighted: false,
      cta: 'Upgrade to Pro',
      ctaHref: '/signup',
      features: [
        'Everything in Enthusiast, Unlimited',
        'Unlimited Radar Keywords & Restock Watches',
        'High-Frequency Radar Scans (< 60s)',
        'Custom Discord Webhook Integration',
        'CSV / PDF Vault Export for Insurance',
        'Geekhack IC Thread Analytics',
        'Direct 1-on-1 Founder Support',
      ],
    },
  ]

  return (
    <section id="pricing" className="py-24 bg-[#FAF9F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F2EB] border border-[#E2DEC5] text-[#4A4841] text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D96B27]" />
            TRANSPARENT PRICING
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181816] tracking-tight">
            Invest in your collection, not expensive tools.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5A574E]">
            Start completely free. Upgrade when you need high-frequency aftermarket scans and unlimited vault storage.
          </p>

          {/* Billing Switch */}
          <div className="mt-8 inline-flex items-center gap-3 p-1.5 bg-[#F4F2EB] rounded-full border border-[#E2DEC5]">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                !annual
                  ? 'bg-white text-[#181816] shadow-xs'
                  : 'text-[#5A574E] hover:text-[#181816]'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                annual
                  ? 'bg-[#181816] text-white shadow-xs'
                  : 'text-[#5A574E] hover:text-[#181816]'
              }`}
            >
              <span>Annual Billing</span>
              <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full ${annual ? 'bg-[#D96B27] text-white' : 'bg-[#E2EEE7] text-[#1C3E2E]'}`}>
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-7xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-white border-2 border-[#D96B27] shadow-tactile-hover ring-4 ring-[#FAEDE1]'
                  : 'bg-white border border-[#E8E5DA] shadow-tactile hover:shadow-tactile-hover'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#D96B27] text-white text-[10px] font-mono font-bold shadow-xs">
                  ★ {plan.badge}
                </div>
              )}

              <div>
                {!plan.highlighted && (
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#FAF9F5] border border-[#E8E5DA] text-[#5A574E]">
                    {plan.badge}
                  </span>
                )}

                <h3 className={`text-2xl font-bold text-[#181816] ${plan.highlighted ? 'mt-1' : 'mt-4'}`}>
                  {plan.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#5A574E] mt-2 leading-relaxed min-h-[40px]">
                  {plan.description}
                </p>

                <div className="mt-6 flex items-baseline gap-1.5 font-mono">
                  <span className="text-4xl sm:text-5xl font-black text-[#181816] tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-xs sm:text-sm text-[#7A766D] font-medium">
                    / {plan.period}
                  </span>
                </div>
                {plan.subtext && (
                  <p className="text-[11px] font-mono text-[#D96B27] font-bold mt-1">
                    {plan.subtext}
                  </p>
                )}

                {/* Features list */}
                <div className="mt-8 pt-6 border-t border-[#F4F2EB] space-y-3">
                  <div className="text-xs font-mono font-bold text-[#181816] uppercase tracking-wider">
                    INCLUDED FEATURES:
                  </div>
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3A3832]">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlighted ? 'text-[#D96B27] font-bold' : 'text-[#2E6349]'}`} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4">
                <Link
                  href={plan.ctaHref}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all duration-150 ${
                    plan.highlighted
                      ? 'bg-[#D96B27] hover:bg-[#C15219] text-white shadow-xs'
                      : 'bg-[#181816] hover:bg-[#D96B27] text-white shadow-xs'
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantees */}
        <div className="mt-12 text-center flex flex-wrap items-center justify-center gap-6 text-xs text-[#7A766D] font-mono">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#2E6349]" />
            Cancel anytime with 1-click
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#D96B27]" />
            14-day money-back guarantee
          </span>
        </div>

      </div>
    </section>
  )
}
