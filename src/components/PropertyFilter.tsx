'use client';

import React from 'react';
import { Search, MapPin, Filter, DollarSign, Home, SlidersHorizontal, RefreshCw } from 'lucide-react';

interface FilterState {
  searchQuery: string;
  city: string;
  propertyType: string;
  status: string;
  maxPrice: number;
  minBeds: number;
}

interface PropertyFilterProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onReset: () => void;
  availableCities: string[];
}

export default function PropertyFilter({ filters, onChange, onReset, availableCities }: PropertyFilterProps) {
  const handleChange = (key: keyof FilterState, value: any) => {
    onChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="w-5 h-5 text-gold-400" />
          <h2 className="font-serif text-lg font-bold text-white">Filter Michigan Properties</h2>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-slate-400 hover:text-gold-400 flex items-center gap-1 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset Filters
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
            <Search className="w-3.5 h-3.5 text-gold-500" /> Search Keyword
          </label>
          <input
            type="text"
            placeholder="Address, neighborhood, zip..."
            value={filters.searchQuery}
            onChange={(e) => handleChange('searchQuery', e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500 placeholder-slate-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-gold-500" /> Michigan Location
          </label>
          <select
            value={filters.city}
            onChange={(e) => handleChange('city', e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500"
          >
            <option value="">All Michigan Cities</option>
            {availableCities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
            <Home className="w-3.5 h-3.5 text-gold-500" /> Property Type
          </label>
          <select
            value={filters.propertyType}
            onChange={(e) => handleChange('propertyType', e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500"
          >
            <option value="">All Types</option>
            <option value="Single Family">Single Family</option>
            <option value="Luxury Estate">Luxury Estate</option>
            <option value="Condo">Condo</option>
            <option value="Townhouse">Townhouse</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-gold-500" /> Listing Status
          </label>
          <select
            value={filters.status}
            onChange={(e) => handleChange('status', e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500"
          >
            <option value="">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Sold">Sold</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-800/80">
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-300 font-semibold flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-gold-500" /> Max Budget Limit
            </span>
            <span className="text-gold-400 font-bold font-mono">
              ${filters.maxPrice >= 2000000 ? '2.0M+' : filters.maxPrice.toLocaleString()}
            </span>
          </div>
          <input
            type="range"
            min={200000}
            max={2000000}
            step={50000}
            value={filters.maxPrice}
            onChange={(e) => handleChange('maxPrice', Number(e.target.value))}
            className="w-full accent-gold-500 cursor-pointer h-2 bg-slate-950 rounded-lg"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 block">
            Minimum Bedrooms
          </label>
          <div className="flex space-x-2">
            {[0, 2, 3, 4, 5].map((beds) => (
              <button
                key={beds}
                type="button"
                onClick={() => handleChange('minBeds', beds)}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                  filters.minBeds === beds
                    ? 'bg-brand-700 text-white border-brand-500 shadow-md'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                {beds === 0 ? 'Any' : `${beds}+ Beds`}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
