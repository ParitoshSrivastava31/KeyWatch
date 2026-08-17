'use client'

import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      q: 'Why should I use KeyWatch instead of Google Sheets or Notion?',
      a: 'Spreadsheets require 100% manual upkeep. You have to remember to check Discord channels, vendor blogs, and Reddit threads yourself. KeyWatch provides automated phase tracking, instant aftermarket keyword push alerts (r/mechmarket & Geekhack), storefront restock monitors, and dynamic vault valuation calculations with zero maintenance required.',
    },
    {
      q: 'How does the zero-maintenance architecture work?',
      a: 'Unlike legacy scrapers that crash from IP bans and need constant server maintenance, KeyWatch utilizes scale-to-zero serverless endpoints and on-demand telemetry. Scrapes run smartly when needed with strict rate-limiting, backed by PostgreSQL Row Level Security (RLS) on Supabase.',
    },
    {
      q: 'How quickly does the Aftermarket Radar find new listings?',
      a: 'Radar monitors active forums and marketplaces (including r/mechmarket and Geekhack Classifieds) in real-time. When a matching [WTS] post is detected for your specified keywords (e.g. "Keycult 1/65" or "GMK Olivia"), an instant alert is triggered to your dashboard and inbox.',
    },
    {
      q: 'Is my keyboard collection and valuation data private?',
      a: 'Yes, 100%. All your collection items, purchase prices, orders, and valuation metrics are protected by PostgreSQL Row Level Security (RLS). Only your authenticated account has cryptographic permission to view or modify your data.',
    },
    {
      q: 'Can I track both Interest Checks (IC) and active Group Buys (GB)?',
      a: 'Absolutely. You can log projects from early Interest Checks (IC) on Geekhack, track community poll sentiment, and seamlessly convert them into active Group Buy orders with custom milestone stages once tooling and manufacturing begin.',
    },
    {
      q: 'Is the Free Starter plan really free forever?',
      a: 'Yes! The Free Starter plan allows you to track up to 5 active Group Buys, monitor 2 radar keywords, and catalog up to 10 items in your vault forever with no credit card required.',
    },
  ]

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section id="faq" className="py-24 bg-[#F4F2EB] border-t border-[#E2DEC5] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#E2DEC5] text-[#4A4841] text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#D96B27]" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181816] tracking-tight">
            Got questions? We&apos;ve got answers.
          </h2>
          <p className="mt-3 text-base text-[#5A574E]">
            Everything you need to know about tracking group buys, radar alerts, and vault valuation.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-[#D8D4C7] shadow-tactile'
                    : 'bg-white/90 border-[#E8E5DA] hover:border-[#D8D4C7]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left gap-4"
                >
                  <span className="text-base font-bold text-[#181816]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#7A766D] flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'transform rotate-180 text-[#D96B27]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-[#5A574E] leading-relaxed border-t border-[#F4F2EB]">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
