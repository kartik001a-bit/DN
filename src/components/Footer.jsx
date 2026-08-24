import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#293D4D] text-white pt-14 pb-8 border-t border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-700/60">
          
          {/* Logo Block Left */}
          <div className="lg:col-span-2 space-y-4">
            <div className="w-fit">
              <Logo className="h-20 w-auto" />
            </div>

            <p className="text-slate-300 text-xs leading-relaxed max-w-md pt-1">
              DN Hospitality brings authentic culinary experiences, standardized food operations, and high-margin franchise opportunities nationwide.
            </p>
          </div>

          {/* List 1: About */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-wider text-white uppercase">
              About
            </h4>
            <ul className="space-y-2 text-xs text-slate-200">
              <li><a href="#home" className="hover:text-[#F59E0B] transition-colors">Our Story</a></li>
              <li><a href="#overview" className="hover:text-[#F59E0B] transition-colors">Overview</a></li>
              <li><a href="#presence" className="hover:text-[#F59E0B] transition-colors">Outlets</a></li>
              <li><a href="#hospitality" className="hover:text-[#F59E0B] transition-colors">Franchise</a></li>
            </ul>
          </div>

          {/* List 2: Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-wider text-white uppercase">
              Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-200">
              <li><a href="#menu" className="hover:text-[#F59E0B] transition-colors">Dine-In Menu</a></li>
              <li><a href="#menu" className="hover:text-[#F59E0B] transition-colors">Express Delivery</a></li>
              <li><a href="#hospitality" className="hover:text-[#F59E0B] transition-colors">Catering &amp; Events</a></li>
              <li><a href="#hospitality" className="hover:text-[#F59E0B] transition-colors">Central Kitchen</a></li>
            </ul>
          </div>

          {/* List 3: Contacts */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-wider text-white uppercase">
              Contacts
            </h4>
            <ul className="space-y-2 text-xs text-slate-200">
              <li className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                <span>Vadodara HQ, Gujarat 390007</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                <span>contact@dnhospitality.india</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <p>&copy; {new Date().getFullYear()} DN Hospitality India. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">FAQ</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
