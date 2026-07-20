'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Upload, X, Star, Image as ImageIcon, Loader2, CheckCircle2 } from 'lucide-react';

interface ImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
}

export default function ImageUploader({ images, onChange }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setErrorMsg('');

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('images', files[i]);
    }

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.urls) {
        onChange([...images, ...data.urls]);
      } else {
        setErrorMsg(data.error || 'Failed to upload images.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Upload connection error.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = (indexToRemove: number) => {
    const updated = images.filter((_, idx) => idx !== indexToRemove);
    onChange(updated);
  };

  const handleSetPrimary = (index: number) => {
    if (index === 0) return;
    const updated = [...images];
    const [selected] = updated.splice(index, 1);
    updated.unshift(selected);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
          <ImageIcon className="w-4 h-4 text-gold-400" /> Property Image Gallery ({images.length})
        </label>
        <span className="text-[11px] text-slate-400">Target Folder: <code className="text-gold-300">public/images/properties/</code></span>
      </div>

      {/* Upload Drop Area */}
      <div className="relative border-2 border-dashed border-slate-700 hover:border-gold-500 rounded-2xl p-6 text-center bg-slate-950/60 transition-colors">
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          disabled={uploading}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        
        <div className="space-y-2 pointer-events-none">
          {uploading ? (
            <div className="flex items-center justify-center space-x-2 text-gold-400">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span className="text-xs font-semibold">Uploading to public/images/properties/...</span>
            </div>
          ) : (
            <>
              <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 text-gold-400 flex items-center justify-center mx-auto">
                <Upload className="w-5 h-5" />
              </div>
              <p className="text-xs text-white font-medium">
                Click or drag & drop multiple property photos here
              </p>
              <p className="text-[11px] text-slate-400">
                Supports JPG, PNG, WEBP, AVIF (Multiple selections allowed)
              </p>
            </>
          )}
        </div>
      </div>

      {errorMsg && (
        <p className="text-xs text-rose-400 bg-rose-950/80 p-2.5 rounded-xl border border-rose-800">{errorMsg}</p>
      )}

      {/* Uploaded Images Preview Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {images.map((url, idx) => (
            <div
              key={idx}
              className={`relative h-24 rounded-xl overflow-hidden border-2 group bg-slate-950 ${
                idx === 0 ? 'border-gold-400 ring-2 ring-gold-400/40' : 'border-slate-800'
              }`}
            >
              <Image src={url} alt={`Property photo ${idx + 1}`} fill className="object-cover" />
              
              {/* Primary Thumbnail Badge */}
              {idx === 0 && (
                <span className="absolute top-1.5 left-1.5 bg-gold-600 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-1 shadow-md">
                  <Star className="w-3 h-3 fill-current" /> Main
                </span>
              )}

              {/* Action Buttons Overlay */}
              <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                {idx !== 0 && (
                  <button
                    type="button"
                    onClick={() => handleSetPrimary(idx)}
                    className="p-1.5 rounded-lg bg-gold-600 hover:bg-gold-500 text-slate-950 font-bold text-[10px] flex items-center gap-1"
                    title="Make Main Thumbnail"
                  >
                    <Star className="w-3 h-3 fill-current" /> Set Main
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  className="p-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white"
                  title="Remove Image"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
