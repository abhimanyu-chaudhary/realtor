'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Testimonial } from '@/types';
import { Star, Quote, CheckCircle2, Heart, Sparkles } from 'lucide-react';

interface TestimonialSectionProps {
  testimonials: Testimonial[];
}

export default function TestimonialSection({ testimonials }: TestimonialSectionProps) {
  const [activeTab, setActiveTab] = useState<string>('All');

  const filtered = activeTab === 'All'
    ? testimonials
    : testimonials.filter((t) => t.transactionType === activeTab);

  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-900/80 border border-brand-700/60 px-3.5 py-1.5 rounded-full text-xs font-semibold text-gold-400">
            <Heart className="w-3.5 h-3.5 fill-current text-purple-300" />
            <span>Honest Realtor Who Truly Cares 💜</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Client Success Stories & Testimonials
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            See how Akankshya combines results-driven negotiation, mortgage underwriting insights, and fun, compassionate guidance across Michigan.
          </p>

          <div className="pt-2 flex items-center justify-center space-x-3">
            <div className="flex items-center text-amber-400 space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="text-sm font-bold text-white">5.0 / 5.0 Rating</span>
            <span className="text-slate-500">•</span>
            <span className="text-xs text-slate-400 font-mono">100% Client Satisfaction</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {['All', 'Bought Home', 'Sold Home', 'First-Time Buyer'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-brand-700 to-brand-800 text-white shadow-glow-purple border border-brand-500/40'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 hover:border-gold-500/40 transition-all duration-300 shadow-xl hover:shadow-glow-purple flex flex-col justify-between space-y-6 relative group"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-900/60 group-hover:text-gold-500/20 transition-colors pointer-events-none" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-amber-400">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="bg-slate-950 text-gold-400 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-slate-800">
                    {item.transactionType}
                  </span>
                </div>

                <p className="font-serif italic text-base text-white font-medium leading-snug">
                  "{item.quote}"
                </p>

                {item.fullReview && (
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.fullReview}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center space-x-3.5">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-gold-500/40 shrink-0 bg-slate-950">
                  <Image
                    src={item.clientAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                    alt={item.clientName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white flex items-center gap-1.5">
                    {item.clientName}
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 inline" />
                  </h4>
                  <span className="text-[11px] text-slate-400 block">{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-brand-950 via-slate-900 to-brand-950 border border-brand-800/80 rounded-3xl p-8 text-center max-w-4xl mx-auto space-y-4 shadow-2xl">
          <h3 className="font-serif text-2xl font-bold text-white">
            Ready to Write Your Own Michigan Home Success Story?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            Whether you are buying your dream home, selling for top dollar, or seeking expert mortgage underwriting advice, Akankshya is here for you.
          </p>
          <div className="pt-2">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 btn-accent-gold text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full shadow-glow-gold"
            >
              <Sparkles className="w-4 h-4 fill-current" /> Book Free Home Matchmaker Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
