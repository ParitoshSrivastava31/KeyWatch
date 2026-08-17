'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Keyboard, Menu, X, ArrowRight, Activity, Terminal } from 'lucide-react'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#E8E4D8] shadow-xs py-3.5' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#181816] text-[#FAF9F5] flex items-center justify-center shadow-xs group-hover:bg-[#D96B27] transition-colors duration-200 border border-[#2E2D2A]">
              <Keyboard className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-[#181816] font-sans">
                  KeyWatch
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-md bg-[#F4F2EB] text-[#6E6A5E] border border-[#E2DEC5]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E6349] animate-pulse" />
                  v2.0
                </span>
              </div>
              <span className="hidden lg:block text-[11px] text-[#7A766D] -mt-0.5 font-medium tracking-tight">
                Mechanical Keyboard Vault & Radar
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#F4F2EB]/90 p-1.5 rounded-full border border-[#E2DEC5] backdrop-blur-md">
            <a 
              href="#features" 
              className="px-4 py-1.5 text-xs font-semibold text-[#5A574E] hover:text-[#181816] rounded-full hover:bg-white transition-all duration-150"
            >
              Features
            </a>
            <a 
              href="#interactive-demo" 
              className="px-4 py-1.5 text-xs font-semibold text-[#5A574E] hover:text-[#181816] rounded-full hover:bg-white transition-all duration-150 flex items-center gap-1.5"
            >
              <Activity className="w-3 h-3 text-[#D96B27]" />
              Interactive Lab
            </a>
            <a 
              href="#radar" 
              className="px-4 py-1.5 text-xs font-semibold text-[#5A574E] hover:text-[#181816] rounded-full hover:bg-white transition-all duration-150"
            >
              Market Radar
            </a>
            <a 
              href="#pricing" 
              className="px-4 py-1.5 text-xs font-semibold text-[#5A574E] hover:text-[#181816] rounded-full hover:bg-white transition-all duration-150"
            >
              Pricing
            </a>
            <a 
              href="#faq" 
              className="px-4 py-1.5 text-xs font-semibold text-[#5A574E] hover:text-[#181816] rounded-full hover:bg-white transition-all duration-150"
            >
              FAQ
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <Link 
              href="/login" 
              className="px-4 py-2 text-sm font-semibold text-[#5A574E] hover:text-[#181816] transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/signup" 
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#181816] hover:bg-[#D96B27] rounded-full shadow-xs transition-all duration-150 group border border-[#2E2D2A]"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <Link 
              href="/signup" 
              className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#181816] rounded-full"
            >
              Get Started
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#5A574E] hover:text-[#181816] rounded-lg hover:bg-[#F4F2EB]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#FAF9F5] border-b border-[#E2DEC5] px-4 pt-4 pb-6 mt-3 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-2.5">
            <a 
              href="#features" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-semibold text-[#3A3832] hover:bg-[#F4F2EB] rounded-xl"
            >
              Features
            </a>
            <a 
              href="#interactive-demo" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-semibold text-[#3A3832] hover:bg-[#F4F2EB] rounded-xl flex items-center justify-between"
            >
              <span>Interactive Lab</span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#F4F2EB] text-[#D96B27] border border-[#E2DEC5]">TEST DRIVE</span>
            </a>
            <a 
              href="#radar" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-semibold text-[#3A3832] hover:bg-[#F4F2EB] rounded-xl"
            >
              Market Radar
            </a>
            <a 
              href="#pricing" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-semibold text-[#3A3832] hover:bg-[#F4F2EB] rounded-xl"
            >
              Pricing
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-semibold text-[#3A3832] hover:bg-[#F4F2EB] rounded-xl"
            >
              FAQ
            </a>
            <div className="pt-3 border-t border-[#E2DEC5] flex flex-col gap-2">
              <Link 
                href="/login" 
                className="w-full text-center py-2.5 text-sm font-semibold text-[#181816] bg-[#F4F2EB] hover:bg-[#EBE7DC] rounded-xl border border-[#E2DEC5]"
              >
                Sign In
              </Link>
              <Link 
                href="/signup" 
                className="w-full text-center py-2.5 text-sm font-bold text-white bg-[#181816] hover:bg-[#D96B27] rounded-xl shadow-xs"
              >
                Create Free Account
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
