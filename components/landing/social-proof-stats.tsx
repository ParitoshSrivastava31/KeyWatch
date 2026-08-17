'use client'

import { Star, Users } from 'lucide-react'

export function SocialProofStats() {
  const stats = [
    { value: '$2.4M+', label: 'Tracked Vault Equity', sub: 'Across 1,200+ unique builds' },
    { value: '14,000+', label: 'Group Buys Logged', sub: 'From Geekhack, GH & Reddit' },
    { value: '99.9%', label: 'Radar Match Accuracy', sub: 'Instant keyword alerts' },
    { value: '3,800+', label: 'Active Enthusiasts', sub: 'Across 42 countries' },
  ]

  const testimonials = [
    {
      quote:
        'Tracking 15+ simultaneous GBs across 8 regional proxies used to be a nightmare of scattered spreadsheets. KeyWatch gives me a single calm, beautiful dashboard.',
      author: 'Alexandre R.',
      role: 'IC Runner & Custom Keyboard Designer',
      avatar: 'AR',
      location: 'Geekhack Veteran',
      rating: 5,
    },
    {
      quote:
        'The Aftermarket Radar scored me a Keycult 1/65 Rev.2 within 6 minutes of being posted on r/mechmarket. Paid for itself tenfold on day one.',
      author: 'Marcus Chen',
      role: 'MechMarket Collector & Streamer',
      avatar: 'MC',
      location: 'Reddit Enthusiast',
      rating: 5,
    },
    {
      quote:
        'The Vault Valuation tool is game-changing. I can log my lubed switch specs, plate materials, and see real market appreciation without manual recalculations.',
      author: 'Elena Rostova',
      role: 'Artisan Keycap Maker',
      avatar: 'ER',
      location: 'KeebTalk Member',
      rating: 5,
    },
  ]

  return (
    <section className="py-24 bg-[#F4F2EB] border-y border-[#E2DEC5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Metric Numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-20">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="p-6 rounded-3xl bg-white border border-[#E8E5DA] shadow-xs text-center flex flex-col items-center justify-center hover:border-[#D8D4C7] transition-all"
            >
              <div className="text-3xl sm:text-4xl font-black text-[#181816] tracking-tight font-mono">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-[#181816] mt-1.5 font-sans">
                {stat.label}
              </div>
              <div className="text-xs text-[#7A766D] mt-0.5 font-mono">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#E2DEC5] text-[#1C3E2E] text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <Users className="w-3.5 h-3.5 text-[#2E6349]" />
            COMMUNITY ENDORSEMENTS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181816] tracking-tight">
            Trusted by the world&apos;s most passionate keyboard builders.
          </h2>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl bg-white border border-[#E8E5DA] shadow-tactile hover:shadow-tactile-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#D96B27] mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D96B27] text-[#D96B27]" />
                  ))}
                </div>
                <p className="text-[#3A3832] text-sm sm:text-base leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#F4F2EB] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#181816] text-[#FAF9F5] font-mono font-bold text-xs flex items-center justify-center shadow-xs">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#181816]">{t.author}</div>
                  <div className="text-xs text-[#7A766D] font-mono">
                    {t.role} • <span className="text-[#D96B27] font-bold">{t.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
