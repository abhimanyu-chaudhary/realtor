'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Key, Menu, X, Phone, ShieldCheck, Heart } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Listings', href: '/listings' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-slate-900/95 backdrop-blur-md border-b border-brand-800/40 py-3 shadow-xl' 
        : 'bg-gradient-to-b from-slate-950/90 to-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-700 via-brand-800 to-gold-600 flex items-center justify-center shadow-glow-purple border border-gold-400/30 group-hover:scale-105 transition-transform">
              <Key className="w-6 h-6 text-gold-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold text-white tracking-wide flex items-center gap-1.5">
                Akankshya <span className="text-gold-400 text-sm font-sans font-normal tracking-widest bg-brand-900/80 px-2 py-0.5 rounded border border-gold-500/30">REALTOR®</span>
              </span>
              <span className="text-[11px] text-slate-300 font-sans tracking-wider flex items-center gap-1">
                Senior Underwriter <ShieldCheck className="w-3 h-3 text-gold-400 inline" /> Michigan, USA
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-1 bg-slate-900/70 p-1.5 rounded-full border border-slate-800 backdrop-blur-sm">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-800 to-brand-700 text-white shadow-md font-semibold border border-brand-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:2488904123"
              className="flex items-center space-x-2 text-xs font-semibold text-slate-300 hover:text-gold-400 transition-colors"
            >
              <Phone className="w-4 h-4 text-gold-500" />
              <span>(248) 890-4123</span>
            </a>
            
            <Link
              href="/contact"
              className="btn-accent-gold text-xs font-bold tracking-wide px-5 py-2.5 rounded-full uppercase shadow-glow-gold flex items-center gap-1.5"
            >
              <Heart className="w-3.5 h-3.5 fill-current text-white" />
              <span>Match My Home</span>
            </Link>

            <Link
              href="/admin"
              className="text-xs text-slate-400 hover:text-slate-200 transition-colors border border-slate-700 px-3 py-1.5 rounded-lg"
            >
              CMS Admin
            </Link>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6 text-gold-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-950/98 border-b border-brand-800 px-4 pt-4 pb-6 mt-3 space-y-3 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-800 text-white font-bold border border-brand-500/40'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-col space-y-3">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full text-center btn-accent-gold text-sm font-bold py-3 rounded-xl uppercase tracking-wider"
            >
              Book Home Matchmaker Call
            </Link>
            
            <Link
              href="/admin"
              onClick={() => setIsOpen(false)}
              className="w-full text-center text-xs text-slate-400 hover:text-white py-2 border border-slate-800 rounded-lg"
            >
              Admin CMS Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
