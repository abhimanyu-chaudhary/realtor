'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Property } from '@/types';
import { X, Bed, Bath, Maximize2, ShieldCheck, CheckCircle2, Phone, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

export default function PropertyModal({ property, onClose }: PropertyModalProps) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [tourSubmitted, setTourSubmitted] = useState(false);
  const [tourName, setTourName] = useState('');
  const [tourEmail, setTourEmail] = useState('');
  const [tourPhone, setTourPhone] = useState('');
  const [tourDate, setTourDate] = useState('');

  if (!property) return null;

  const images = property.images && property.images.length > 0 ? property.images : [property.primaryImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'];

  const principal = property.price * 0.8;
  const r = (6.5 / 100) / 12;
  const n = 360;
  const monthlyP_I = Math.round((principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  const estimatedTax = Math.round((property.price * 0.018) / 12);
  const estimatedIns = Math.round((property.price * 0.004) / 12);
  const totalMonthly = monthlyP_I + estimatedTax + estimatedIns;

  const handleTourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTourSubmitted(true);
    setTimeout(() => {
      setTourSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto bg-slate-950/90 backdrop-blur-md">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between sticky top-0 z-20">
          <div>
            <span className="text-xs text-gold-400 font-semibold uppercase tracking-widest">{property.propertyType}</span>
            <h2 className="font-serif text-xl font-bold text-white line-clamp-1">{property.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-8 flex-1">
          <div className="space-y-3">
            <div className="relative h-80 sm:h-[420px] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
              <Image
                src={images[activeImgIndex]}
                alt={`${property.title} image ${activeImgIndex + 1}`}
                fill
                className="object-cover"
              />
              
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 backdrop-blur-md text-white border border-slate-700 flex items-center justify-center hover:bg-brand-700 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 backdrop-blur-md text-white border border-slate-700 flex items-center justify-center hover:bg-brand-700 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="absolute bottom-4 left-4 bg-slate-950/90 backdrop-blur-md border border-slate-800 px-5 py-2.5 rounded-2xl shadow-xl">
                <span className="text-[11px] text-slate-400 block uppercase">Listing Price</span>
                <span className="font-serif text-3xl font-extrabold text-gold-400">
                  ${property.price.toLocaleString()}
                </span>
              </div>
            </div>

            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIndex(idx)}
                    className={`relative w-20 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                      activeImgIndex === idx ? 'border-gold-400 scale-105 shadow-glow-gold' : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image src={img} alt="Thumb" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-950 rounded-2xl border border-slate-800 text-center">
            <div>
              <span className="text-slate-400 text-xs block">Bedrooms</span>
              <span className="font-serif text-xl font-bold text-white flex items-center justify-center gap-1 mt-0.5">
                <Bed className="w-4 h-4 text-gold-400" /> {property.bedrooms}
              </span>
            </div>
            <div>
              <span className="text-slate-400 text-xs block">Bathrooms</span>
              <span className="font-serif text-xl font-bold text-white flex items-center justify-center gap-1 mt-0.5">
                <Bath className="w-4 h-4 text-gold-400" /> {property.bathrooms}
              </span>
            </div>
            <div>
              <span className="text-slate-400 text-xs block">Square Feet</span>
              <span className="font-serif text-xl font-bold text-white flex items-center justify-center gap-1 mt-0.5">
                <Maximize2 className="w-4 h-4 text-gold-400" /> {property.sqft.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-slate-400 text-xs block">Status</span>
              <span className="font-semibold text-emerald-400 text-sm block mt-1">
                {property.status} ({property.listingType})
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-3">
                <h3 className="font-serif text-lg font-bold text-white border-l-2 border-brand-500 pl-3">
                  Property Description
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                  {property.description}
                </p>
              </div>

              {property.features && property.features.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-serif text-lg font-bold text-white border-l-2 border-gold-500 pl-3">
                    Key Features & Amenities
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                    {property.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-slate-950/70 border border-slate-800 p-2.5 rounded-xl">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-gradient-to-br from-brand-950/80 to-slate-950 p-5 rounded-2xl border border-brand-800/60 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-5 h-5 text-gold-400" />
                    <h4 className="font-serif font-bold text-white text-base">Senior Underwriter Payment Estimate</h4>
                  </div>
                  <span className="text-[11px] text-purple-300 bg-brand-900/60 border border-purple-500/30 px-2.5 py-1 rounded-full font-mono">
                    20% Down • 6.5% Rate
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center text-xs">
                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[11px]">Principal & Interest</span>
                    <span className="font-bold text-white text-sm font-mono mt-1 block">${monthlyP_I.toLocaleString()}/mo</span>
                  </div>
                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[11px]">Est. Property Tax</span>
                    <span className="font-bold text-white text-sm font-mono mt-1 block">${estimatedTax.toLocaleString()}/mo</span>
                  </div>
                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[11px]">Est. Home Insurance</span>
                    <span className="font-bold text-white text-sm font-mono mt-1 block">${estimatedIns.toLocaleString()}/mo</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-brand-800/40">
                  <span className="text-xs text-slate-300 font-medium">Total Estimated Monthly Payment:</span>
                  <span className="font-serif text-xl font-bold text-gold-400">${totalMonthly.toLocaleString()}/mo</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <h3 className="font-serif text-lg font-bold text-white">Schedule Private Tour</h3>
                  <p className="text-xs text-slate-400">Directly with Akankshya (@realtorakankshya)</p>
                </div>

                {tourSubmitted ? (
                  <div className="bg-emerald-950/80 border border-emerald-500/50 p-4 rounded-xl text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                    <h4 className="font-bold text-white text-sm">Tour Request Sent!</h4>
                    <p className="text-xs text-emerald-200">Akankshya will reach out to confirm your walkthrough time.</p>
                  </div>
                ) : (
                  <form onSubmit={handleTourSubmit} className="space-y-3">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={tourName}
                        onChange={(e) => setTourName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={tourEmail}
                        onChange={(e) => setTourEmail(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="(248) 555-0199"
                        value={tourPhone}
                        onChange={(e) => setTourPhone(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">Preferred Tour Date</label>
                      <input
                        type="date"
                        required
                        value={tourDate}
                        onChange={(e) => setTourDate(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full btn-accent-gold py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-glow-gold flex items-center justify-center gap-1.5 mt-2"
                    >
                      <Calendar className="w-3.5 h-3.5" /> Book Walkthrough
                    </button>
                  </form>
                )}
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-2">
                <a
                  href="tel:2488904123"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 py-2 rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-400" /> Call Realtor Directly
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
