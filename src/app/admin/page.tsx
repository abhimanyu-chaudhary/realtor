'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  INITIAL_PROPERTIES, 
  INITIAL_TESTIMONIALS, 
  INITIAL_BLOGS, 
  INITIAL_INQUIRIES, 
  DEFAULT_SITE_SETTINGS 
} from '@/lib/data-store';
import ImageUploader from '@/components/ImageUploader';
import { Property, Testimonial, BlogPost, Inquiry, SiteSettings } from '@/types';
import { 
  Lock, Key, Building2, Sliders, MessageSquare, BookOpen, Mail, 
  Plus, Edit, Trash2, CheckCircle2, X, Star, Upload, Eye, ShieldCheck, RefreshCw 
} from 'lucide-react';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [activeTab, setActiveTab] = useState<'properties' | 'settings' | 'testimonials' | 'blogs' | 'inquiries'>('properties');

  // Dynamic CMS States
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [blogs, setBlogs] = useState<BlogPost[]>(INITIAL_BLOGS);
  const [inquiries, setInquiries] = useState<Inquiry[]>(INITIAL_INQUIRIES);

  // Property Modal Form State
  const [showPropertyForm, setShowPropertyForm] = useState(false);
  const [editingPropertyId, setEditingPropertyId] = useState<number | string | null>(null);
  const [propTitle, setPropTitle] = useState('');
  const [propPrice, setPropPrice] = useState<number>(750000);
  const [propAddress, setPropAddress] = useState('');
  const [propCity, setPropCity] = useState('Bloomfield Hills');
  const [propZip, setPropZip] = useState('48304');
  const [propBeds, setPropBeds] = useState<number>(4);
  const [propBaths, setPropBaths] = useState<number>(3.5);
  const [propSqft, setPropSqft] = useState<number>(3400);
  const [propType, setPropType] = useState<'Single Family' | 'Condo' | 'Luxury Estate' | 'Townhouse'>('Single Family');
  const [propStatus, setPropStatus] = useState<'Active' | 'Pending' | 'Sold'>('Active');
  const [propFeatured, setPropFeatured] = useState(true);
  const [propDesc, setPropDesc] = useState('');
  const [propFeaturesText, setPropFeaturesText] = useState('');
  const [propImages, setPropImages] = useState<string[]>([]);

  // Testimonial Form State
  const [showTestimonialForm, setShowTestimonialForm] = useState(false);
  const [tClientName, setTClientName] = useState('');
  const [tLocation, setTLocation] = useState('Bloomfield Hills, MI');
  const [tType, setTType] = useState<'Bought Home' | 'Sold Home' | 'First-Time Buyer'>('Bought Home');
  const [tRating, setTRating] = useState(5);
  const [tQuote, setTQuote] = useState('');
  const [tFullReview, setTFullReview] = useState('');

  // Authentication Login Handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'admin' || passwordInput === 'realtor123' || passwordInput === '1234') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect Password! (Use "admin" or "realtor123" to log in)');
    }
  };

  // Open Property Form
  const openNewPropertyForm = () => {
    setEditingPropertyId(null);
    setPropTitle('');
    setPropPrice(750000);
    setPropAddress('');
    setPropCity('Bloomfield Hills');
    setPropZip('48304');
    setPropBeds(4);
    setPropBaths(3.5);
    setPropSqft(3400);
    setPropType('Single Family');
    setPropStatus('Active');
    setPropFeatured(true);
    setPropDesc('');
    setPropFeaturesText('Chef\'s Kitchen, Heated Garage, Premium Hardwood');
    setPropImages(['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80']);
    setShowPropertyForm(true);
  };

  // Edit Existing Property
  const openEditPropertyForm = (prop: Property) => {
    setEditingPropertyId(prop.id);
    setPropTitle(prop.title);
    setPropPrice(prop.price);
    setPropAddress(prop.address);
    setPropCity(prop.city);
    setPropZip(prop.zip);
    setPropBeds(prop.bedrooms);
    setPropBaths(prop.bathrooms);
    setPropSqft(prop.sqft);
    setPropType(prop.propertyType);
    setPropStatus(prop.status);
    setPropFeatured(prop.featured);
    setPropDesc(prop.description);
    setPropFeaturesText(prop.features ? prop.features.join(', ') : '');
    setPropImages(prop.images || [prop.primaryImage || '']);
    setShowPropertyForm(true);
  };

  // Save Property Form
  const handleSaveProperty = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = propTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString().slice(-4);
    const featureArray = propFeaturesText.split(',').map(s => s.trim()).filter(Boolean);

    if (editingPropertyId) {
      // Update
      setProperties(prev => prev.map(p => {
        if (p.id === editingPropertyId) {
          return {
            ...p,
            title: propTitle,
            price: propPrice,
            address: propAddress,
            city: propCity,
            zip: propZip,
            bedrooms: propBeds,
            bathrooms: propBaths,
            sqft: propSqft,
            propertyType: propType,
            status: propStatus,
            featured: propFeatured,
            description: propDesc,
            features: featureArray,
            images: propImages,
            primaryImage: propImages[0] || p.primaryImage
          };
        }
        return p;
      }));
    } else {
      // Create
      const newProp: Property = {
        id: Date.now(),
        title: propTitle,
        slug,
        price: propPrice,
        address: propAddress,
        city: propCity,
        state: 'MI',
        zip: propZip,
        bedrooms: propBeds,
        bathrooms: propBaths,
        sqft: propSqft,
        propertyType: propType,
        status: propStatus,
        listingType: 'For Sale',
        featured: propFeatured,
        description: propDesc,
        features: featureArray,
        images: propImages,
        primaryImage: propImages[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        createdAt: new Date().toISOString().split('T')[0]
      };
      setProperties(prev => [newProp, ...prev]);
    }

    setShowPropertyForm(false);
  };

  // Delete Property
  const handleDeleteProperty = (id: number | string) => {
    if (confirm('Are you sure you want to delete this property listing?')) {
      setProperties(prev => prev.filter(p => p.id !== id));
    }
  };

  // Save Site Settings CMS
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Website Frontend Settings updated successfully!');
  };

  // Add Testimonial
  const handleSaveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    const newT: Testimonial = {
      id: Date.now(),
      clientName: tClientName,
      location: tLocation,
      transactionType: tType,
      rating: tRating,
      quote: tQuote,
      fullReview: tFullReview || tQuote,
      clientAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      featured: true
    };
    setTestimonials(prev => [newT, ...prev]);
    setShowTestimonialForm(false);
  };

  // LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-700 to-gold-600 flex items-center justify-center mx-auto shadow-glow-purple border border-gold-400/30">
              <Lock className="w-7 h-7 text-gold-300" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-white">Akankshya Realtor CMS</h1>
            <p className="text-xs text-slate-400">Website Administration & Property Management Portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Admin Security Password</label>
              <input
                type="password"
                required
                placeholder="Enter password (e.g. admin)"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500"
              />
            </div>
            <button
              type="submit"
              className="w-full btn-accent-gold py-3 rounded-xl text-xs font-bold uppercase tracking-wider shadow-glow-gold flex items-center justify-center gap-2"
            >
              <Key className="w-4 h-4" /> Enter CMS Dashboard
            </button>
          </form>
          <p className="text-[11px] text-center text-slate-500">Default password for demo: <code className="text-gold-400 font-mono">admin</code></p>
        </div>
      </div>
    );
  }

  // AUTHENTICATED ADMIN DASHBOARD
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-24">
      
      {/* Header Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-gold-400 uppercase tracking-widest block">Admin Portal Active</span>
          <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-white">Website CMS Dashboard</h1>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsAuthenticated(false)}
            className="text-xs text-rose-400 hover:text-white bg-slate-950 hover:bg-rose-900/60 border border-slate-800 px-4 py-2 rounded-xl transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('properties')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'properties'
              ? 'bg-brand-700 text-white shadow-glow-purple border border-brand-500/40'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
          }`}
        >
          <Building2 className="w-4 h-4" /> Properties ({properties.length})
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'settings'
              ? 'bg-brand-700 text-white shadow-glow-purple border border-brand-500/40'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
          }`}
        >
          <Sliders className="w-4 h-4" /> Site Content CMS
        </button>

        <button
          onClick={() => setActiveTab('testimonials')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'testimonials'
              ? 'bg-brand-700 text-white shadow-glow-purple border border-brand-500/40'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
          }`}
        >
          <Star className="w-4 h-4" /> Testimonials ({testimonials.length})
        </button>

        <button
          onClick={() => setActiveTab('blogs')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'blogs'
              ? 'bg-brand-700 text-white shadow-glow-purple border border-brand-500/40'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4" /> Blogs ({blogs.length})
        </button>

        <button
          onClick={() => setActiveTab('inquiries')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'inquiries'
              ? 'bg-brand-700 text-white shadow-glow-purple border border-brand-500/40'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
          }`}
        >
          <Mail className="w-4 h-4" /> Lead Inquiries ({inquiries.length})
        </button>
      </div>

      {/* TAB 1: PROPERTIES MANAGEMENT */}
      {activeTab === 'properties' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-white">Michigan Listings Manager</h2>
            <button
              onClick={openNewPropertyForm}
              className="btn-accent-gold text-xs font-bold px-5 py-2.5 rounded-xl uppercase tracking-wider flex items-center gap-1.5 shadow-glow-gold"
            >
              <Plus className="w-4 h-4" /> Create New Listing
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((prop) => (
              <div key={prop.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="relative h-44 w-full rounded-xl overflow-hidden bg-slate-950">
                    <Image
                      src={prop.primaryImage || (prop.images && prop.images[0]) || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'}
                      alt={prop.title}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute top-2 left-2 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-950/80 text-gold-400 border border-slate-700">
                      {prop.status}
                    </span>
                  </div>

                  <div>
                    <span className="font-serif text-lg font-bold text-white block">${prop.price.toLocaleString()}</span>
                    <h3 className="text-sm font-semibold text-slate-200 line-clamp-1">{prop.title}</h3>
                    <p className="text-xs text-slate-400">{prop.address}, {prop.city}, MI</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <button
                    onClick={() => openEditPropertyForm(prop)}
                    className="text-xs text-gold-400 font-semibold hover:underline flex items-center gap-1"
                  >
                    <Edit className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => handleDeleteProperty(prop.id)}
                    className="text-xs text-rose-400 font-semibold hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PROPERTY CREATE / EDIT MODAL */}
      {showPropertyForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 my-auto max-h-[92vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="font-serif text-xl font-bold text-white">
                {editingPropertyId ? 'Edit Property Listing' : 'Create New Property Listing'}
              </h3>
              <button onClick={() => setShowPropertyForm(false)} className="w-9 h-9 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProperty} className="space-y-5 text-xs">
              
              <div>
                <label className="font-bold text-slate-300 block mb-1">Listing Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bloomfield Manor & Gardens"
                  value={propTitle}
                  onChange={(e) => setPropTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Price ($) *</label>
                  <input
                    type="number"
                    required
                    value={propPrice}
                    onChange={(e) => setPropPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-gold-500 font-mono"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Michigan City *</label>
                  <input
                    type="text"
                    required
                    value={propCity}
                    onChange={(e) => setPropCity(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-gold-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Zip Code *</label>
                  <input
                    type="text"
                    required
                    value={propZip}
                    onChange={(e) => setPropZip(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-gold-500"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Street Address *</label>
                <input
                  type="text"
                  required
                  placeholder="4820 Turtle Creek Ln"
                  value={propAddress}
                  onChange={(e) => setPropAddress(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Bedrooms</label>
                  <input
                    type="number"
                    value={propBeds}
                    onChange={(e) => setPropBeds(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Bathrooms</label>
                  <input
                    type="number"
                    step="0.5"
                    value={propBaths}
                    onChange={(e) => setPropBaths(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Square Feet</label>
                  <input
                    type="number"
                    value={propSqft}
                    onChange={(e) => setPropSqft(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Status</label>
                  <select
                    value={propStatus}
                    onChange={(e) => setPropStatus(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                    <option value="Sold">Sold</option>
                  </select>
                </div>
              </div>

              {/* MULTI-IMAGE UPLOADER COMPONENT */}
              <div className="pt-2 border-t border-slate-800">
                <ImageUploader
                  images={propImages}
                  onChange={(newImages) => setPropImages(newImages)}
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Description</label>
                <textarea
                  rows={3}
                  value={propDesc}
                  onChange={(e) => setPropDesc(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Key Features (comma-separated)</label>
                <input
                  type="text"
                  placeholder="Heated Pool, Chef's Kitchen, EV Charger"
                  value={propFeaturesText}
                  onChange={(e) => setPropFeaturesText(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowPropertyForm(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-accent-gold px-6 py-2.5 rounded-xl font-bold uppercase tracking-wider shadow-glow-gold"
                >
                  Save Property
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* TAB 2: WEBSITE CONTENT SETTINGS CMS */}
      {activeTab === 'settings' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="font-serif text-xl font-bold text-white">Website Frontend Content CMS</h2>
            <p className="text-xs text-slate-400">Edit Realtor details, taglines, phone, email, and statistics live on the website.</p>
          </div>

          <form onSubmit={handleSaveSettings} className="space-y-6 text-xs">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-slate-300 block mb-1">Realtor Name</label>
                <input
                  type="text"
                  value={settings.realtorName}
                  onChange={(e) => setSettings({ ...settings, realtorName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Hero Subtitle & Tagline</label>
                <input
                  type="text"
                  value={settings.tagline}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="font-bold text-slate-300 block mb-1">Phone Number</label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Email Address</label>
                <input
                  type="text"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Instagram Handle</label>
                <input
                  type="text"
                  value={settings.instagramHandle}
                  onChange={(e) => setSettings({ ...settings, instagramHandle: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="font-bold text-slate-300 block mb-1">Homes Matched Counter</label>
                <input
                  type="text"
                  value={settings.propertiesSoldTotal}
                  onChange={(e) => setSettings({ ...settings, propertiesSoldTotal: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Sales Volume Counter</label>
                <input
                  type="text"
                  value={settings.salesVolume}
                  onChange={(e) => setSettings({ ...settings, salesVolume: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Avg Days on Market</label>
                <input
                  type="text"
                  value={settings.avgDaysOnMarket}
                  onChange={(e) => setSettings({ ...settings, avgDaysOnMarket: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-accent-gold px-6 py-3 rounded-xl font-bold uppercase tracking-wider shadow-glow-gold"
            >
              Save Website Content Settings
            </button>

          </form>
        </div>
      )}

      {/* TAB 3: TESTIMONIALS CMS */}
      {activeTab === 'testimonials' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-white">Client Testimonials Manager</h2>
            <button
              onClick={() => {
                setTClientName('');
                setTQuote('');
                setTFullReview('');
                setShowTestimonialForm(true);
              }}
              className="btn-accent-gold text-xs font-bold px-5 py-2.5 rounded-xl uppercase flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Add New Testimonial
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white text-sm">{t.clientName}</h3>
                    <span className="text-xs text-slate-400">{t.location} • {t.transactionType}</span>
                  </div>
                  <button
                    onClick={() => setTestimonials(prev => prev.filter(item => item.id !== t.id))}
                    className="text-rose-400 hover:text-white"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="font-serif italic text-xs text-slate-300">"{t.quote}"</p>
              </div>
            ))}
          </div>

          {showTestimonialForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-lg space-y-4 text-xs">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="font-serif font-bold text-white text-base">Add Client Testimonial</h3>
                  <button onClick={() => setShowTestimonialForm(false)}><X className="w-5 h-5 text-slate-400" /></button>
                </div>
                <form onSubmit={handleSaveTestimonial} className="space-y-3">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Client Name *</label>
                    <input type="text" required value={tClientName} onChange={(e) => setTClientName(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Location *</label>
                    <input type="text" required value={tLocation} onChange={(e) => setTLocation(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Quote Headline *</label>
                    <textarea required rows={2} value={tQuote} onChange={(e) => setTQuote(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white" />
                  </div>
                  <div className="flex justify-end space-x-2 pt-2">
                    <button type="button" onClick={() => setShowTestimonialForm(false)} className="px-4 py-2 bg-slate-800 rounded-xl">Cancel</button>
                    <button type="submit" className="btn-accent-gold px-5 py-2 rounded-xl font-bold">Save Review</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: BLOGS CMS */}
      {activeTab === 'blogs' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-white">Michigan Real Estate Blog Posts</h2>
            <button className="btn-accent-gold text-xs font-bold px-5 py-2.5 rounded-xl uppercase flex items-center gap-1">
              <Plus className="w-4 h-4" /> New Article
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogs.map((b) => (
              <div key={b.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
                <span className="text-[10px] text-gold-400 font-bold uppercase">{b.category}</span>
                <h3 className="font-bold text-white text-sm">{b.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2">{b.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: LEAD INQUIRIES CENTER */}
      {activeTab === 'inquiries' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="font-serif text-xl font-bold text-white">Client Lead & Tour Requests</h2>
            <p className="text-xs text-slate-400">View incoming client messages and schedule requests.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-mono">
                <tr>
                  <th className="p-3">Client Name</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Phone / Email</th>
                  <th className="p-3">Property / Message</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {inquiries.map((inq) => (
                  <tr key={inq.id} className="hover:bg-slate-950/60">
                    <td className="p-3 font-bold text-white">{inq.fullName}</td>
                    <td className="p-3"><span className="bg-brand-950 text-gold-400 px-2 py-0.5 rounded border border-brand-800 font-mono">{inq.inquiryType}</span></td>
                    <td className="p-3">{inq.phone}<br/><span className="text-[11px] text-slate-500">{inq.email}</span></td>
                    <td className="p-3 max-w-xs truncate">{inq.message}</td>
                    <td className="p-3"><span className="text-emerald-400 font-bold">{inq.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
