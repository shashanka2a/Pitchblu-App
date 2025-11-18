"use client";

import { ArrowLeft, Upload, Calendar, ChevronRight, Info } from 'lucide-react';
import { useState } from 'react';

interface ListSpaceFormProps {
  onBack: () => void;
}

export function ListSpaceForm({ onBack }: ListSpaceFormProps) {
  const [formData, setFormData] = useState({
    markPrivate: false,
    publish: true,
    addToPortfolio: true,
  });

  return (
    <div className="min-h-screen bg-[#0A1628] pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#0F1E33]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={onBack} className="text-white hover:text-[#D4AF37] transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-white">List a Space</h2>
        </div>
      </header>

      {/* Form Content */}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Info Text */}
        <p className="text-white/60 text-sm">
          List your space for entertainment industry rentals. Provide detailed information 
          about amenities, location, and pricing to attract the right projects.
        </p>

        {/* Space Images Upload */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Space images
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <div className="bg-[#1E293B] border-2 border-dashed border-white/20 rounded-lg p-12 flex flex-col items-center justify-center hover:border-[#D4AF37] transition-colors cursor-pointer">
            <Upload className="w-8 h-8 text-white/40 mb-2" />
            <span className="text-white/60 text-sm">Upload images of your space</span>
          </div>
        </div>

        {/* Space Name */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Space name
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <input
            type="text"
            placeholder="Enter a descriptive name for your space"
            className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
            maxLength={50}
          />
          <span className="text-white/40 text-xs">0/50</span>
        </div>

        {/* Space Type */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Space type
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white/60 flex items-center justify-between hover:border-[#D4AF37] transition-colors">
            <span>Select space type (Studio, House, Apartment, etc.)</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Location */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Location
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <input
            type="text"
            placeholder="Enter location (City, Area)"
            className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        {/* Pricing */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Pricing
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60">₹</span>
              <input
                type="text"
                placeholder="Amount"
                className="w-full bg-[#1E293B] border border-white/10 rounded-lg pl-8 pr-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <button className="bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white/60 flex items-center justify-between hover:border-[#D4AF37] transition-colors">
              <span>/Day</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Space Description */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Space description
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <textarea
            placeholder="Describe your space, its features, amenities, and what makes it suitable for shoots. Include details about size, rooms, natural lighting, parking, etc."
            className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37] min-h-[120px] resize-none"
            maxLength={500}
          />
          <span className="text-white/40 text-xs">0/500</span>
        </div>

        {/* Amenities */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Amenities
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white/60 flex items-center justify-between hover:border-[#D4AF37] transition-colors">
            <span>Select available amenities</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Size/Area */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Size (sq ft)
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <input
            type="text"
            placeholder="Enter approximate size"
            className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        {/* Availability */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Availability
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white/60 flex items-center justify-between hover:border-[#D4AF37] transition-colors">
            <span>Set available dates</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Suitable For */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Suitable for
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white/60 flex items-center justify-between hover:border-[#D4AF37] transition-colors">
            <span>Select project types (Film, Web Series, Ad Shoots, etc.)</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Expandable Sections */}
        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Additional Images
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Virtual Tour / Video
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Rules & Restrictions
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Toggles */}
        <div className="space-y-3">
          <div className="flex items-center justify-between py-3">
            <span className="text-white">Mark as private</span>
            <button
              onClick={() => setFormData({ ...formData, markPrivate: !formData.markPrivate })}
              className={`w-12 h-6 rounded-full transition-colors ${
                formData.markPrivate ? 'bg-[#D4AF37]' : 'bg-white/20'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                formData.markPrivate ? 'translate-x-[26px]' : 'translate-x-[2px]'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between py-3">
            <span className="text-white">Publish</span>
            <button
              onClick={() => setFormData({ ...formData, publish: !formData.publish })}
              className={`w-12 h-6 rounded-full transition-colors ${
                formData.publish ? 'bg-[#4CAF50]' : 'bg-white/20'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                formData.publish ? 'translate-x-[26px]' : 'translate-x-[2px]'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between py-3">
            <span className="text-white">Add to portfolio</span>
            <button
              onClick={() => setFormData({ ...formData, addToPortfolio: !formData.addToPortfolio })}
              className={`w-12 h-6 rounded-full transition-colors ${
                formData.addToPortfolio ? 'bg-[#4CAF50]' : 'bg-white/20'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                formData.addToPortfolio ? 'translate-x-[26px]' : 'translate-x-[2px]'
              }`} />
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button className="w-full bg-[#D4AF37] text-[#0A1628] rounded-lg px-6 py-4 hover:bg-[#C4A137] transition-colors">
          List Space
        </button>
      </div>
    </div>
  );
}
