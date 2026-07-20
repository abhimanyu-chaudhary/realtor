'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Heart, Send, CheckCircle2, ShieldCheck, Calendar, Sparkles } from 'lucide-react';
import { DEFAULT_SITE_SETTINGS } from '@/lib/data-store';

export default function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Buy');
  const [preferredCity, setPreferredCity] = useState('Bloomfield Hills');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 pb-20">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-brand-900/80 border border-brand-700/60 px-3.5 py-1.5 rounded-full text-xs font-semibold text-gold-400">
          <Heart className="w-3.5 h-3.5 fill-current text-purple-300" />
          <span>Honest. Fun. Results-Driven Care.</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Get in Touch with Akankshya
        </h1>
        <p className="text-xs sm:text-sm text-slate-300">
          Whether you are looking to buy a Michigan home, sell for top dollar, or request a free home valuation, I am here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Form (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="font-serif text-2xl font-bold text-white">Send a Direct Message</h2>
            <p className="text-xs text-slate-400 mt-1">Fill out the form below for a rapid response within 24 hours.</p>
          </div>

          {submitted ? (
            <div className="bg-emerald-950/80 border border-emerald-500/50 p-8 rounded-2xl text-center space-y-3 my-8">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="font-serif text-2xl font-bold text-white">Thank You, {fullName}!</h3>
              <p className="text-xs text-emerald-200 max-w-md mx-auto">
                Your inquiry has been received. Akankshya (@realtorakankshya) will personally reach out to discuss your Michigan real estate goals.
              </p>
              <button
                onClick={() => { setSubmitted(false); setFullName(''); setMessage(''); }}
                className="btn-accent-gold text-xs font-bold px-6 py-2.5 rounded-full uppercase mt-4"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 block">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Smith"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 block">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="jane@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 block">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="(248) 890-4123"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 block">I Am Looking To...</label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500"
                  >
                    <option value="Buy">Buy a Michigan Home</option>
                    <option value="Sell">Sell My Property</option>
                    <option value="Valuation">Request Free Home Valuation</option>
                    <option value="Mortgage">Mortgage / Underwriting Advice</option>
                    <option value="Consultation">Book Strategy Call</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 block">Preferred Michigan Area</label>
                <select
                  value={preferredCity}
                  onChange={(e) => setPreferredCity(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500"
                >
                  <option value="Bloomfield Hills">Bloomfield Hills</option>
                  <option value="Birmingham">Birmingham</option>
                  <option value="Troy">Troy</option>
                  <option value="Ann Arbor">Ann Arbor</option>
                  <option value="Novi">Novi</option>
                  <option value="Detroit">Detroit Metro</option>
                  <option value="Other">Other Michigan Area</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 block">Your Message or Property Details</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell me about your ideal home timeframe, budget, or property address..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-gold-500"
                />
              </div>

              <button
                type="submit"
                className="w-full btn-accent-gold py-3 rounded-2xl text-xs font-bold uppercase tracking-wider shadow-glow-gold flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Send Direct Message
              </button>

            </form>
          )}
        </div>

        {/* Right Info Box (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <h3 className="font-serif text-xl font-bold text-white border-l-2 border-gold-500 pl-3">
              Direct Contact Details
            </h3>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-start space-x-3.5 bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                <Phone className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[11px]">Direct Phone / Text</span>
                  <a href="tel:2488904123" className="font-bold text-white hover:text-gold-400">{DEFAULT_SITE_SETTINGS.phone}</a>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                <Mail className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[11px]">Email Address</span>
                  <a href={`mailto:${DEFAULT_SITE_SETTINGS.email}`} className="font-bold text-white hover:text-gold-400">{DEFAULT_SITE_SETTINGS.email}</a>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                <Instagram className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[11px]">Instagram DM</span>
                  <a href={DEFAULT_SITE_SETTINGS.instagramUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:text-gold-400">{DEFAULT_SITE_SETTINGS.instagramHandle}</a>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[11px]">Office Location</span>
                  <span className="font-bold text-white">{DEFAULT_SITE_SETTINGS.officeLocation}</span>
                </div>
              </div>
            </div>

            <div className="bg-brand-950/80 border border-brand-800/60 p-4 rounded-2xl space-y-2 text-xs text-purple-200">
              <div className="flex items-center space-x-2 text-gold-400 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>#goldenkeygroup Member</span>
              </div>
              <p className="text-[11px] text-slate-300">
                Equal Housing Opportunity Realtor serving Bloomfield Hills, Birmingham, Troy, Ann Arbor, Novi, and Metro Detroit.
              </p>
            </div>
          </div>

          {/* Free Valuation Request Banner */}
          <div className="bg-gradient-to-br from-gold-950/60 via-slate-900 to-brand-950/60 border border-gold-500/40 rounded-3xl p-6 text-center space-y-3 shadow-glow-gold">
            <Sparkles className="w-8 h-8 text-gold-400 mx-auto" />
            <h4 className="font-serif text-lg font-bold text-white">Curious About Your Home's Market Equity?</h4>
            <p className="text-xs text-slate-300">
              Get an underwriter-backed valuation report on your Michigan property with zero obligation.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
