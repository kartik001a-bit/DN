import React, { useState } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#032F3C] text-white shadow-md border-b border-slate-700/40">
      <div className="max-w-20xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Left Menu Links */}
        <nav className="hidden lg:flex items-center gap-6 text-[11px] font-bold tracking-widest uppercase text-slate-100">
          <a href="#home" className="hover:text-[#F59E0B] transition-colors">HOME</a>
          <a href="#brands" className="hover:text-[#F59E0B] transition-colors">OUR BRANDS</a>
          <a href="#menu" className="hover:text-[#F59E0B] transition-colors">MENU</a>
          <a href="#presence" className="hover:text-[#F59E0B] transition-colors">OUR PRESENCE</a>
          <a href="#events" className="hover:text-[#F59E0B] transition-colors">EVENTS</a>
        </nav>

        {/* Center Official Logo */}
        <a href="#" className="py-1 flex items-center justify-center">
          <Logo className="h-14 sm:h-16 w-auto block" />
        </a>

        {/* Right Menu Links & Action Button */}
        <div className="hidden lg:flex items-center gap-6">
          <nav className="flex items-center gap-5 text-[11px] font-bold tracking-widest uppercase text-slate-100">
            <a href="#stories" className="hover:text-[#F59E0B] transition-colors">STORIES</a>
          </nav>

          <a 
            href="#hospitality" 
            className="bg-[#EE4B4E] hover:bg-[#d93a3d] text-white font-extrabold px-4 py-2 rounded-[6px] text-xs uppercase tracking-wider shadow-md transition-all duration-200"
          >
            PARTNER WITH US
          </a>

          <a href="#hospitality" className="text-[11px] font-bold tracking-widest text-slate-100 hover:text-white uppercase">
            ABOUT US
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-gray-200 hover:text-white p-2"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
        </button>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1E2E3A] border-t border-slate-700 px-6 py-5 space-y-3">
          <a href="#home" onClick={() => setMobileMenuOpen(false)} className="block text-xs font-bold text-[#F59E0B]">HOME</a>
          <a href="#brands" onClick={() => setMobileMenuOpen(false)} className="block text-xs font-bold text-gray-200">OUR BRANDS</a>
          <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="block text-xs font-bold text-gray-200">MENU</a>
          <a href="#presence" onClick={() => setMobileMenuOpen(false)} className="block text-xs font-bold text-gray-200">OUR PRESENCE</a>
          <a href="#events" onClick={() => setMobileMenuOpen(false)} className="block text-xs font-bold text-gray-200">EVENTS</a>
          <a href="#stories" onClick={() => setMobileMenuOpen(false)} className="block text-xs font-bold text-gray-200">STORIES</a>
          <a href="#hospitality" onClick={() => setMobileMenuOpen(false)} className="block text-xs font-bold text-gray-200">ABOUT US</a>
          <a href="#hospitality" onClick={() => setMobileMenuOpen(false)} className="w-full text-center bg-[#EE4B4E] text-white font-extrabold py-2.5 rounded-[6px] block text-xs uppercase tracking-wider shadow-md">
            PARTNER WITH US
          </a>
        </div>
      )}
    </header>
  );
}
