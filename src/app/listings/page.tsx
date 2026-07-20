'use client';

import React, { useState, useMemo } from 'react';
import { INITIAL_PROPERTIES } from '@/lib/data-store';
import PropertyCard from '@/components/PropertyCard';
import PropertyFilter from '@/components/PropertyFilter';
import PropertyModal from '@/components/PropertyModal';
import { Property } from '@/types';
import { Home, Building2 } from 'lucide-react';

export default function ListingsPage() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  
  const initialFilterState = {
    searchQuery: '',
    city: '',
    propertyType: '',
    status: '',
    maxPrice: 2000000,
    minBeds: 0,
  };

  const [filters, setFilters] = useState(initialFilterState);

  const availableCities = useMemo(() => {
    const cities = new Set(INITIAL_PROPERTIES.map((p) => p.city));
    return Array.from(cities);
  }, []);

  const filteredProperties = useMemo(() => {
    return INITIAL_PROPERTIES.filter((p) => {
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const matchTitle = p.title.toLowerCase().includes(q);
        const matchAddr = p.address.toLowerCase().includes(q);
        const matchCity = p.city.toLowerCase().includes(q);
        const matchZip = p.zip.toLowerCase().includes(q);
        if (!matchTitle && !matchAddr && !matchCity && !matchZip) return false;
      }
      if (filters.city && p.city.toLowerCase() !== filters.city.toLowerCase()) {
        return false;
      }
      if (filters.propertyType && p.propertyType !== filters.propertyType) {
        return false;
      }
      if (filters.status && p.status !== filters.status) {
        return false;
      }
      if (p.price > filters.maxPrice) {
        return false;
      }
      if (filters.minBeds > 0 && p.bedrooms < filters.minBeds) {
        return false;
      }
      return true;
    });
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-brand-900/80 border border-brand-700/60 px-3.5 py-1.5 rounded-full text-xs font-semibold text-gold-400">
          <Building2 className="w-3.5 h-3.5 text-gold-400" />
          <span>Michigan Property Catalog</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Explore Available Michigan Properties
        </h1>
        <p className="text-xs sm:text-sm text-slate-300">
          Browse Active, Pending, and Recently Sold properties in Bloomfield Hills, Birmingham, Troy, Ann Arbor, Novi, and Metro Detroit.
        </p>
      </div>

      <PropertyFilter
        filters={filters}
        onChange={(newFilters) => setFilters(newFilters)}
        onReset={() => setFilters(initialFilterState)}
        availableCities={availableCities}
      />

      <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-3">
        <span>Showing <strong className="text-white font-mono">{filteredProperties.length}</strong> Properties Found</span>
        <span className="text-purple-300">Senior Underwriter Valuation Verified</span>
      </div>

      {filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((prop) => (
            <PropertyCard
              key={prop.id}
              property={prop}
              onSelect={(p) => setSelectedProperty(p)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center space-y-4">
          <Home className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="font-serif text-xl font-bold text-white">No Properties Match Your Filter</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Try adjusting your budget slider, city selection, or minimum bedrooms to see more available listings.
          </p>
          <button
            onClick={() => setFilters(initialFilterState)}
            className="btn-accent-gold text-xs font-bold px-6 py-2.5 rounded-full uppercase tracking-wider shadow-glow-gold"
          >
            Reset All Filters
          </button>
        </div>
      )}

      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </div>
  );
}
