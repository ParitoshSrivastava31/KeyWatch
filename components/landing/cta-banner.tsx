'use client'

import Link from 'next/link'
import { ArrowRight, Sparkles, ShieldCheck, CheckCircle2, Terminal } from 'lucide-react'

export function CtaBanner() {
  return (
    <section className="py-20 bg-[#FAF9F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl p-8 sm:p-12 lg:p-16 bg-[#181816] text-[#FAF9F5] shadow-2xl overflow-hidden border border-[#2E2D2A]">
          
          {/* Subtle Anodized Warm Accents */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-[#D96B27]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-[#2E6349]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
            
            {/* Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#FAEDE1] text-xs font-mono font-bold uppercase tracking-wider mb-6">
              <Terminal className="w-3.5 h-3.5 text-[#D96B27]" />
              ZERO SETUP • FREE FOREVER TIER
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
              Ready to upgrade your mechanical keyboard hobby?
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#D8D4C7] max-w-2xl leading-relaxed">
              Join thousands of custom keyboard builders tracking 18-month manufacturing timelines, hunting rare aftermarket listings, and valuing their entire build vault.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link
                href="/signup"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold text-[#181816] bg-[#FAF9F5] hover:bg-[#FAEDE1] shadow-lg hover:scale-[1.02] transition-all duration-150 group"
              >
                <span>Create Free Account</span>
                <ArrowRight className="w-4 h-4 text-[#D96B27] group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-base font-semibold text-[#FAF9F5] bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-sm transition-all duration-150"
              >
                <span>Sign In to Dashboard</span>
              </Link>
            </div>

            {/* Guarantees */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-[#A6A297] font-mono">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#2E6349]" />
                No credit card required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D96B27]" />
                Row-Level Security isolated
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
