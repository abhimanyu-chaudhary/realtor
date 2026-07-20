'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { INITIAL_BLOGS } from '@/lib/data-store';
import { BlogPost } from '@/types';
import { BookOpen, Clock, User, ArrowRight, ShieldCheck, Tag, X } from 'lucide-react';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  const categories = ['All', 'Mortgage & Underwriting', 'Michigan Market Insights', 'Seller Tips', 'Buyer Guides'];

  const filteredBlogs = selectedCategory === 'All'
    ? INITIAL_BLOGS
    : INITIAL_BLOGS.filter((b) => b.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 pb-20">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-brand-900/80 border border-brand-700/60 px-3.5 py-1.5 rounded-full text-xs font-semibold text-gold-400">
          <BookOpen className="w-3.5 h-3.5 text-gold-400" />
          <span>Real Estate & Underwriting Insights</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Michigan Real Estate & Mortgage Blog
        </h1>
        <p className="text-xs sm:text-sm text-slate-300">
          Expert guides, neighborhood breakdowns, and underwriting secrets from Akankshya (@realtorakankshya).
        </p>
      </div>

      {/* Categories Filter */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
              selectedCategory === cat
                ? 'bg-gradient-to-r from-brand-700 to-brand-800 text-white shadow-glow-purple border border-brand-500/40'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBlogs.map((post) => (
          <article
            key={post.id}
            onClick={() => setActiveArticle(post)}
            className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-gold-500/40 transition-all duration-300 shadow-xl hover:shadow-glow-purple flex flex-col justify-between cursor-pointer group"
          >
            <div>
              {/* Image */}
              <div className="relative h-52 w-full overflow-hidden bg-slate-950">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-slate-950/90 backdrop-blur-md border border-slate-800 text-gold-400 text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <div className="flex items-center space-x-3 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1"><User className="w-3 h-3 text-brand-400" /> {post.author}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-gold-400" /> {post.readTime}</span>
                </div>

                <h3 className="font-serif text-lg font-bold text-white group-hover:text-gold-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2">
              <span className="text-xs text-gold-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Full Guide <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Article Detail Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl my-auto">
            
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <span className="text-xs text-gold-400 font-semibold uppercase">{activeArticle.category}</span>
                <h2 className="font-serif text-2xl font-bold text-white">{activeArticle.title}</h2>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="w-9 h-9 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative h-64 w-full rounded-2xl overflow-hidden border border-slate-800">
              <Image src={activeArticle.coverImage} alt={activeArticle.title} fill className="object-cover" />
            </div>

            <div className="space-y-4 text-sm text-slate-300 leading-relaxed max-h-[40vh] overflow-y-auto pr-2">
              <p className="font-semibold text-slate-200">{activeArticle.excerpt}</p>
              <p>{activeArticle.content}</p>
              <p>
                When buying or selling in Michigan, having a Senior Underwriter evaluating contract contingencies ensures your appraisal buffer is protected and your loan approval remains seamless.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">Published by {activeArticle.author}</span>
              <a
                href="/contact"
                className="btn-accent-gold text-xs font-bold px-5 py-2.5 rounded-full uppercase"
              >
                Discuss with Akankshya
              </a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
