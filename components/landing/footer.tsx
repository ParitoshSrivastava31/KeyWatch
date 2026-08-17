'use client'

import Link from 'next/link'
import { Keyboard, Heart, Shield } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[#F4F2EB] border-t border-[#E2DEC5] text-[#5A574E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#181816] flex items-center justify-center text-[#FAF9F5] shadow-xs">
                <Keyboard className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-[#181816] font-sans">
                KeyWatch
              </span>
            </Link>
            <p className="text-sm text-[#7A766D] max-w-sm leading-relaxed">
              The zero-maintenance command center for custom mechanical keyboard group buys, aftermarket keyword radar alerts, and collection vault valuation.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-[#7A766D]">
              <span className="w-2 h-2 rounded-full bg-[#2E6349]" />
              <span>All Systems Operational • Scale-to-Zero</span>
            </div>
          </div>

          {/* Col 1: Product */}
          <div>
            <h4 className="text-xs font-mono font-bold text-[#181816] uppercase tracking-wider mb-4">
              PRODUCT
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a href="#features" className="hover:text-[#181816] transition-colors">
                  GB Tracker
                </a>
              </li>
              <li>
                <a href="#interactive-demo" className="hover:text-[#181816] transition-colors">
                  Interactive Lab
                </a>
              </li>
              <li>
                <a href="#radar" className="hover:text-[#181816] transition-colors">
                  Market Radar
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#181816] transition-colors">
                  Pricing Plans
                </a>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#181816] transition-colors">
                  User Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Community */}
          <div>
            <h4 className="text-xs font-mono font-bold text-[#181816] uppercase tracking-wider mb-4">
              COMMUNITY
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a 
                  href="https://geekhack.org" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-[#181816] transition-colors"
                >
                  Geekhack Forums
                </a>
              </li>
              <li>
                <a 
                  href="https://reddit.com/r/mechmarket" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-[#181816] transition-colors"
                >
                  r/mechmarket
                </a>
              </li>
              <li>
                <a 
                  href="https://reddit.com/r/MechanicalKeyboards" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-[#181816] transition-colors"
                >
                  r/MechanicalKeyboards
                </a>
              </li>
              <li>
                <a 
                  href="https://discord.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-[#181816] transition-colors"
                >
                  KeyWatch Discord
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Resources & Trust */}
          <div>
            <h4 className="text-xs font-mono font-bold text-[#181816] uppercase tracking-wider mb-4">
              SECURITY & SPECS
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a href="#faq" className="hover:text-[#181816] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <span className="text-[#7A766D] flex items-center gap-1.5 font-mono text-xs">
                  <Shield className="w-3.5 h-3.5 text-[#2E6349]" />
                  PostgreSQL RLS
                </span>
              </li>
              <li>
                <span className="text-[#7A766D] font-mono text-xs">
                  Supabase Auth Guard
                </span>
              </li>
              <li>
                <Link href="/login" className="text-[#D96B27] font-bold hover:underline">
                  Account Sign In ➔
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#E2DEC5] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#7A766D]">
          <p>© {new Date().getFullYear()} KeyWatch. Built for mechanical keyboard collectors worldwide.</p>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span className="flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-[#D96B27] fill-[#D96B27]" /> for the community
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
