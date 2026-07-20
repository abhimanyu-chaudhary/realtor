'use client';

import React from 'react';
import Image from 'next/image';
import { Property } from '@/types';
import { Bed, Bath, Maximize2, MapPin, Sparkles, Eye, ShieldCheck } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onSelect?: (property: Property) => void;
}

export default function PropertyCard({ property, onSelect }: PropertyCardProps) {
  const primaryImg = property.primaryImage || (property.images && property.images[0]) || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80';

  const statusColor = 
    property.status === 'Active' ? 'bg-emerald-500/90 text-white' :
    property.status === 'Pending' ? 'bg-amber-500/90 text-white' :
    'bg-slate-700/90 text-slate-200';

  return (
    <div 
      onClick={() => onSelect && onSelect(property)}
      className="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-brand-500/50 shadow-xl hover:shadow-glow-purple transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1.5"
    >
      <div className="relative h-64 w-full overflow-hidden bg-slate-950">
        <Image
          src={primaryImg}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md backdrop-blur-md ${statusColor}`}>
            {property.status}
          </span>
          {property.featured && (
            <span className="bg-gradient-to-r from-gold-600 to-amber-500 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md flex items-center gap-1 border border-gold-300/40">
              <Sparkles className="w-3 h-3 fill-current" /> Featured
            </span>
          )}
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between z-10">
          <div>
            <span className="text-xs font-semibold text-gold-400 uppercase tracking-widest block font-sans">
              {property.propertyType}
            </span>
            <span className="font-serif text-2xl font-bold text-white tracking-tight drop-shadow-md">
              ${property.price.toLocaleString()}
            </span>
          </div>
          <button 
            className="w-9 h-9 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700 flex items-center justify-center text-slate-200 group-hover:bg-brand-600 group-hover:text-white group-hover:border-brand-500 transition-all shadow-md"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="font-serif text-lg font-bold text-white group-hover:text-gold-400 transition-colors line-clamp-1">
            {property.title}
          </h3>
          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-brand-400 shrink-0" />
            <span className="line-clamp-1">{property.address}, {property.city}, {property.state} {property.zip}</span>
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 py-3 px-3 bg-slate-950/80 rounded-xl border border-slate-800 text-slate-300 text-xs">
          <div className="flex items-center space-x-1.5 justify-center">
            <Bed className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span className="font-semibold">{property.bedrooms} <span className="text-slate-400 font-normal">Beds</span></span>
          </div>
          <div className="flex items-center space-x-1.5 justify-center border-x border-slate-800">
            <Bath className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span className="font-semibold">{property.bathrooms} <span className="text-slate-400 font-normal">Baths</span></span>
          </div>
          <div className="flex items-center space-x-1.5 justify-center">
            <Maximize2 className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span className="font-semibold">{property.sqft.toLocaleString()} <span className="text-slate-400 font-normal">sqft</span></span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
          <span className="inline-flex items-center gap-1 text-purple-300 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-400" /> Underwriter Verified
          </span>
          <span className="text-gold-400 font-semibold group-hover:underline flex items-center gap-1">
            Explore Details →
          </span>
        </div>
      </div>
    </div>
  );
}
