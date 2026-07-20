'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { INITIAL_PROPERTIES, INITIAL_TESTIMONIALS, DEFAULT_SITE_SETTINGS } from '@/lib/data-store';
import PropertyCard from '@/components/PropertyCard';
import PropertyModal from '@/components/PropertyModal';
import UnderwriterCalculator from '@/components/UnderwriterCalculator';
import TestimonialSection from '@/components/TestimonialSection';
import { Property } from '@/types';
import { Key, ShieldCheck, Heart, Search, MapPin, Sparkles, ArrowRight, Award, TrendingUp, CheckCircle2, Instagram, Phone } from 'lucide-react';

export default function HomePage() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const featuredProperties = INITIAL_PROPERTIES.filter((p) => p.featured || p.status === 'Active');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams();
    if (searchQuery) query.set('q', searchQuery);
    if (selectedCity) query.set('city', selectedCity);
    window.location.href = `/listings?${query.toString()}`;
  };

  return (
    <div className="space-y-24 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-center justify-center pt-8 pb-16 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80"
            alt="Michigan Luxury Estate"
            fill
            priority
            className="object-cover object-center filter brightness-50 contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/40" />
        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute top-1/3 left-10 w-72 h-72 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gold-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full space-y-10 text-center">
          
          {/* Top Pill Badges */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-slate-900/80 backdrop-blur-md border border-brand-500/40 px-4 py-2 rounded-full shadow-2xl">
            <span className="flex items-center gap-1 text-xs font-bold text-gold-400">
              <ShieldCheck className="w-4 h-4 text-gold-400" /> Senior Underwriter
            </span>
            <span className="text-slate-500">•</span>
            <span className="flex items-center gap-1 text-xs font-bold text-purple-300">
              <Heart className="w-3.5 h-3.5 fill-current text-purple-400" /> Home Matchmaker
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-xs font-semibold text-slate-300">#goldenkeygroup</span>
          </div>

          {/* Main Title & Tagline */}
          <div className="max-w-4xl mx-auto space-y-4">
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-none drop-shadow-lg">
              Matching Hearts to <span className="gold-gradient-text">Homes</span> Across Michigan
            </h1>
            <p className="text-base sm:text-xl text-slate-200 font-normal max-w-2xl mx-auto leading-relaxed drop-shadow">
              Trusted, fun, and results-driven real estate guidance. Powered by deep mortgage underwriting insights so you never overpay or face closing surprises.
            </p>
          </div>

          {/* Quick Search Bar Widget */}
          <div className="max-w-4xl mx-auto bg-slate-900/90 backdrop-blur-xl border border-slate-700/80 p-4 sm:p-5 rounded-3xl shadow-2xl">
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              
              <div className="sm:col-span-6 relative">
                <Search className="w-4 h-4 text-gold-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="City, zip, address (e.g. Bloomfield Hills)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-2xl pl-10 pr-4 py-3 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="sm:col-span-3 relative">
                <MapPin className="w-4 h-4 text-gold-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-2xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-brand-500 appearance-none"
                >
                  <option value="">All MI Cities</option>
                  <option value="Bloomfield Hills">Bloomfield Hills</option>
                  <option value="Birmingham">Birmingham</option>
                  <option value="Troy">Troy</option>
                  <option value="Ann Arbor">Ann Arbor</option>
                  <option value="Novi">Novi</option>
                  <option value="Detroit">Detroit Metro</option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="w-full h-full btn-accent-gold py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-glow-gold"
                >
                  <Search className="w-4 h-4" /> Find Homes
                </button>
              </div>

            </form>
          </div>

          {/* Quick Stats Banner */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-4 border-t border-slate-800/80 text-center text-xs">
            <div className="bg-slate-900/60 backdrop-blur-md p-3 rounded-2xl border border-slate-800">
              <span className="font-serif text-2xl font-bold text-gold-400 block">{DEFAULT_SITE_SETTINGS.propertiesSoldTotal}</span>
              <span className="text-slate-400 text-[11px]">Michigan Homes Matched</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur-md p-3 rounded-2xl border border-slate-800">
              <span className="font-serif text-2xl font-bold text-gold-400 block">{DEFAULT_SITE_SETTINGS.salesVolume}</span>
              <span className="text-slate-400 text-[11px]">Closed Sales Volume</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur-md p-3 rounded-2xl border border-slate-800">
              <span className="font-serif text-2xl font-bold text-gold-400 block">{DEFAULT_SITE_SETTINGS.avgDaysOnMarket}</span>
              <span className="text-slate-400 text-[11px]">Avg. Days on Market</span>
            </div>
            <div className="bg-slate-900/60 backdrop-blur-md p-3 rounded-2xl border border-slate-800">
              <span className="font-serif text-2xl font-bold text-gold-400 block">5.0 ★</span>
              <span className="text-slate-400 text-[11px]">Client Rating</span>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURED PROPERTIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 text-gold-400 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-4 h-4" /> Featured Michigan Listings
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white">
              Handpicked Michigan Homes
            </h2>
          </div>
          <Link
            href="/listings"
            className="btn-primary-purple text-xs font-bold px-6 py-3 rounded-full uppercase tracking-wider flex items-center gap-2 shadow-glow-purple"
          >
            Explore All Listings <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((prop) => (
            <PropertyCard
              key={prop.id}
              property={prop}
              onSelect={(p) => setSelectedProperty(p)}
            />
          ))}
        </div>
      </section>

      {/* THE UNDERWRITER ADVANTAGE (ABOUT TEASER) */}
      <section className="bg-slate-900 border-y border-slate-800 py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Image / Profile Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-[480px] w-full rounded-3xl overflow-hidden border-2 border-gold-500/40 shadow-glow-purple bg-slate-950">
                <Image
                  src="/images/realtorakankshya.jpg"
                  alt="Akankshya Michigan Realtor"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-slate-800 space-y-1">
                  <span className="text-xs font-bold text-gold-400 uppercase tracking-widest block">Senior Underwriter & Realtor</span>
                  <h3 className="font-serif text-2xl font-bold text-white">Akankshya</h3>
                  <p className="text-xs text-slate-300">"Honest Realtor who truly cares 💜 #goldenkeygroup"</p>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="bg-brand-900/80 border border-brand-700 text-gold-400 text-xs font-semibold px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-gold-400" /> The Underwriter Advantage
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                  Why Work With an Underwriter Realtor?
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Most buyers and sellers only find out about appraisal shortfalls or loan approval hurdles days before closing. With Akankshya’s dual background as a Senior Mortgage Underwriter and active Michigan Realtor, you get preemptive financial clarity at every step.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-3 bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white text-sm">Appraisal Protection & Pricing Precision</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Accurate valuation models ensure buyers don't overpay and sellers price aggressively for max return.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white text-sm">Financing Speed & Closing Certainty</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Pre-screened mortgage files reduce underwriting turnarounds and prevent last-minute buyer fall-throughs.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white text-sm">Fun, Honest & Results-Driven Care</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Real estate should be an exciting milestone! Enjoy warm, transparent, and dedicated service from start to finish.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="btn-accent-gold text-xs font-bold px-6 py-3 rounded-full uppercase tracking-wider shadow-glow-gold"
                >
                  Read Akankshya's Full Story
                </Link>
                <a
                  href="https://www.instagram.com/realtorakankshya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 px-5 py-3 rounded-full text-xs font-semibold flex items-center gap-2 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-pink-400" /> @realtorakankshya
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* MORTGAGE CALCULATOR WIDGET */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <UnderwriterCalculator />
      </section>

      {/* CLIENT TESTIMONIALS SECTION */}
      <TestimonialSection testimonials={INITIAL_TESTIMONIALS} />

      {/* PROPERTY LIGHTBOX MODAL */}
      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />

    </div>
  );
}
