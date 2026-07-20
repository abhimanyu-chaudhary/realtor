'use client';

import React from 'react';
import Link from 'next/link';
import { Key, ShieldCheck, Instagram, Phone, Mail, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-700 to-gold-600 flex items-center justify-center border border-gold-400/30 shadow-glow-purple">
                <Key className="w-5 h-5 text-gold-300" />
              </div>
              <span className="font-serif text-2xl font-bold text-white">
                Akankshya
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Michigan Realtor | Senior Underwriter | Home Matchmaker. Trusted, fun, and results-driven real estate guidance across Metro Detroit & Southeast Michigan. #goldenkeygroup 💜
            </p>
            <div className="pt-2 flex items-center space-x-3">
              <a
                href="https://www.instagram.com/realtorakankshya"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-pink-400 hover:text-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 transition-all shadow-md"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <span className="text-xs text-slate-400 font-mono">@realtorakankshya</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white tracking-wide border-l-2 border-gold-500 pl-3">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link href="/" className="hover:text-gold-400 transition-colors">Home & Hero Showcase</Link></li>
              <li><Link href="/listings" className="hover:text-gold-400 transition-colors">Michigan Property Listings</Link></li>
              <li><Link href="/about" className="hover:text-gold-400 transition-colors">The Underwriter Advantage (About)</Link></li>
              <li><Link href="/blog" className="hover:text-gold-400 transition-colors">Michigan Real Estate Blog</Link></li>
              <li><Link href="/contact" className="hover:text-gold-400 transition-colors">Schedule Consultation / Valuation</Link></li>
              <li><Link href="/admin" className="hover:text-white text-brand-400 font-medium transition-colors">Website Admin CMS</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white tracking-wide border-l-2 border-brand-500 pl-3">
              Michigan Market Focus
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
              <span className="bg-slate-900 border border-slate-800 px-2.5 py-1.5 rounded-md text-center">Bloomfield Hills</span>
              <span className="bg-slate-900 border border-slate-800 px-2.5 py-1.5 rounded-md text-center">Birmingham</span>
              <span className="bg-slate-900 border border-slate-800 px-2.5 py-1.5 rounded-md text-center">Troy</span>
              <span className="bg-slate-900 border border-slate-800 px-2.5 py-1.5 rounded-md text-center">Ann Arbor</span>
              <span className="bg-slate-900 border border-slate-800 px-2.5 py-1.5 rounded-md text-center">Novi</span>
              <span className="bg-slate-900 border border-slate-800 px-2.5 py-1.5 rounded-md text-center">Detroit Metro</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white tracking-wide border-l-2 border-gold-500 pl-3">
              Contact & Brokerage
            </h3>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span>Bloomfield Hills & Metro Detroit, MI, USA</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <a href="tel:2488904123" className="hover:text-white transition-colors">(248) 890-4123</a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold-500 shrink-0" />
                <a href="mailto:akankshya@goldenkeymichigan.com" className="hover:text-white transition-colors">akankshya@goldenkeymichigan.com</a>
              </div>
              <div className="pt-2">
                <div className="inline-flex items-center space-x-2 bg-brand-950/80 border border-brand-800/60 px-3 py-2 rounded-lg text-[11px] text-brand-300">
                  <ShieldCheck className="w-4 h-4 text-gold-400" />
                  <span>Member of #goldenkeygroup</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Akankshya Real Estate. All rights reserved. Equal Housing Opportunity REALTOR®.</p>
          <div className="flex items-center space-x-4">
            <span>Michigan License #RE-MI-4820</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
