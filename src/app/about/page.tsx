'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_SITE_SETTINGS } from '@/lib/data-store';
import { Key, ShieldCheck, Heart, Instagram, Award, MapPin, Phone, Mail, Sparkles, CheckCircle2, TrendingUp, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="space-y-20 pb-16">
      
      {/* Hero Header */}
      <section className="relative bg-slate-900 border-b border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Realtor Photo */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-[500px] w-full rounded-3xl overflow-hidden border-2 border-gold-400/40 shadow-glow-purple bg-slate-950">
                <Image
                  src="/images/realtorakankshya.jpg"
                  alt="Akankshya Realtor"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-800 text-center">
                  <span className="font-serif text-xl font-bold text-white">Akankshya</span>
                  <p className="text-xs text-gold-400 font-semibold">Michigan Realtor | Senior Underwriter</p>
                  <p className="text-[11px] text-purple-300 mt-1">#goldenkeygroup 💜</p>
                </div>
              </div>
            </div>

            {/* Right Story & Pillars */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-brand-900/80 border border-brand-700 px-3.5 py-1.5 rounded-full text-xs font-semibold text-gold-400">
                <Heart className="w-3.5 h-3.5 fill-current text-purple-300" />
                <span>Trusted. Fun. Results-Driven.</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Meet Akankshya: Your Michigan Home Matchmaker
              </h1>
              
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>
                  {DEFAULT_SITE_SETTINGS.bioParagraph1}
                </p>
                <p>
                  {DEFAULT_SITE_SETTINGS.bioParagraph2}
                </p>
              </div>

              {/* Stats Box */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-center">
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <span className="font-serif text-2xl font-bold text-gold-400 block">{DEFAULT_SITE_SETTINGS.propertiesSoldTotal}</span>
                  <span className="text-[11px] text-slate-400">Homes Matched</span>
                </div>
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <span className="font-serif text-2xl font-bold text-gold-400 block">{DEFAULT_SITE_SETTINGS.salesVolume}</span>
                  <span className="text-[11px] text-slate-400">Volume Sold</span>
                </div>
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  <span className="font-serif text-2xl font-bold text-gold-400 block">5.0 ★</span>
                  <span className="text-[11px] text-slate-400">Client Rating</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* CORE PILLARS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="font-serif text-3xl font-extrabold text-white">
            The Golden Key Philosophy
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Four guiding principles behind every client interaction and home match in Michigan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-3 hover:border-gold-500/40 transition-colors">
            <ShieldCheck className="w-8 h-8 text-gold-400" />
            <h3 className="font-serif font-bold text-white text-lg">Underwriting Rigor</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every home price and contract term is scrutinized through mortgage underwriting standards to protect client equity.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-3 hover:border-brand-500/40 transition-colors">
            <Heart className="w-8 h-8 text-purple-400" />
            <h3 className="font-serif font-bold text-white text-lg">Honest Care 💜</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              No pushy sales tactics. Honest advice on whether a property fits your lifestyle, budget, and long-term financial goals.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-3 hover:border-gold-500/40 transition-colors">
            <TrendingUp className="w-8 h-8 text-gold-400" />
            <h3 className="font-serif font-bold text-white text-lg">Results-Driven</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Strategic offer structuring that wins multiple-offer scenarios for buyers and nets maximum equity for sellers.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-3 hover:border-brand-500/40 transition-colors">
            <Sparkles className="w-8 h-8 text-purple-400" />
            <h3 className="font-serif font-bold text-white text-lg">Fun & Stress-Free</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Home buying should be a joy! We keep the process engaging, positive, and seamless from tour to closing day.
            </p>
          </div>

        </div>
      </section>

      {/* INSTAGRAM FEED SHOWCASE */}
      <section className="bg-slate-900 border-y border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold text-pink-400 flex items-center gap-1.5">
                <Instagram className="w-4 h-4" /> Live Instagram Updates
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Follow @realtorakankshya
              </h2>
            </div>
            <a
              href="https://www.instagram.com/realtorakankshya"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent-gold text-xs font-bold px-5 py-2.5 rounded-full uppercase tracking-wider flex items-center gap-2"
            >
              Follow on Instagram <Instagram className="w-4 h-4" />
            </a>
          </div>

          {/* Instagram Mock Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <a 
              href="https://www.instagram.com/realtorakankshya" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative h-60 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950"
            >
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
                alt="Instagram post"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/10 transition-colors" />
              <div className="absolute bottom-3 left-3 right-3 text-[11px] text-white font-medium drop-shadow">
                #goldenkeygroup Just Closed in Bloomfield! 🏠💜
              </div>
            </a>

            <a 
              href="https://www.instagram.com/realtorakankshya" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative h-60 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950"
            >
              <Image
                src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80"
                alt="Instagram post"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/10 transition-colors" />
              <div className="absolute bottom-3 left-3 right-3 text-[11px] text-white font-medium drop-shadow">
                Underwriter Tips for 2026 Home Buyers 📈✨
              </div>
            </a>

            <a 
              href="https://www.instagram.com/realtorakankshya" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative h-60 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950"
            >
              <Image
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80"
                alt="Instagram post"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/10 transition-colors" />
              <div className="absolute bottom-3 left-3 right-3 text-[11px] text-white font-medium drop-shadow">
                Troy MI Market Tour with Happy Clients 🎉
              </div>
            </a>

            <a 
              href="https://www.instagram.com/realtorakankshya" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative h-60 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950"
            >
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80"
                alt="Instagram post"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/10 transition-colors" />
              <div className="absolute bottom-3 left-3 right-3 text-[11px] text-white font-medium drop-shadow">
                Home Matchmaker at Work in Birmingham 🔑
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="max-w-5xl mx-auto px-4 text-center space-y-6">
        <h2 className="font-serif text-3xl font-bold text-white">
          Ready to Start Your Michigan Real Estate Journey?
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          Reach out to Akankshya today for a personalized home valuation, mortgage review, or property search strategy.
        </p>
        <div>
          <Link
            href="/contact"
            className="btn-accent-gold text-xs font-bold px-8 py-3.5 rounded-full uppercase tracking-wider shadow-glow-gold inline-flex items-center gap-2"
          >
            Contact Akankshya Directly <Phone className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
