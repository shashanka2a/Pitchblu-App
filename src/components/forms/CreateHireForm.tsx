"use client";

import { ArrowLeft, Upload, Calendar, ChevronRight, Info } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CreateHireFormProps {
  onBack: () => void;
}

export function CreateHireForm({ onBack }: CreateHireFormProps) {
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
          <h2 className="text-white">Create New Hire</h2>
        </div>
      </header>

      {/* Form Content */}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Info Text */}
        <p className="text-white/60 text-sm">
          Fill out the relevant sections and provide details about the role or project you're hiring for. Upload media to showcase the opportunity and its requirements. This will help attract the right talent and encourage relevant applications.
        </p>

        {/* Thumbnail Upload */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Thumbnail
          </label>
          <div className="bg-[#1E293B] border-2 border-dashed border-white/20 rounded-lg p-12 flex flex-col items-center justify-center hover:border-[#D4AF37] transition-colors cursor-pointer">
            <Upload className="w-8 h-8 text-white/40 mb-2" />
            <span className="text-white/60 text-sm">Upload video or image here</span>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Title
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <input
            type="text"
            placeholder="Ex: Casting Lead Actor for Romantic Comedy Series '10"
            className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
            maxLength={50}
          />
          <span className="text-white/40 text-xs">0/50</span>
        </div>

        {/* Content Type */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Content type
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white/60 flex items-center justify-between hover:border-[#D4AF37] transition-colors">
            <span>Select content type</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Desired Professionals */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Desired professionals
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white/60 flex items-center justify-between hover:border-[#D4AF37] transition-colors">
            <span>Select the required professions for this hire</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Total Duration */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Total duration
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Input the Entire Duration of this proposed projec"
              className="flex-1 bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
            />
            <button className="bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-[#D4AF37] hover:border-[#D4AF37] transition-colors">
              Days
            </button>
          </div>
        </div>

        {/* Age */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Age
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="<="
              className="w-20 bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
            />
            <input
              type="text"
              placeholder="Enter age"
              className="flex-1 bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {/* Gender */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Gender
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white/60 flex items-center justify-between hover:border-[#D4AF37] transition-colors">
            <span>Select Gender</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Deadline */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Deadline
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="DD/MM/YYYY"
              className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37] pr-12"
            />
            <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#D4AF37]" />
          </div>
        </div>

        {/* Location of Proposed Work */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Location of proposed work
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <input
            type="text"
            placeholder="Enter location here..."
            className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
            maxLength={50}
          />
          <span className="text-white/40 text-xs">0/50</span>
        </div>

        {/* Your Profession for this Project */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Your profession for this project
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white/60 flex items-center justify-between hover:border-[#D4AF37] transition-colors">
            <span>Select your professions</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Hire Message */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Hire Message
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <textarea
            placeholder="Use this section to provide a brief message about the opportunity, expectations, and any specific requirements for the role. This is your chance to give potential candidates a clear understanding of what you're looking for and what they..."
            className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37] min-h-[120px] resize-none"
            maxLength={500}
          />
          <span className="text-white/40 text-xs">0/500</span>
        </div>

        {/* Expandable Sections */}
        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Upload Images
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Upload Videos
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Tagged crew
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
          Create Hire
        </button>
      </div>
    </div>
  );
}
