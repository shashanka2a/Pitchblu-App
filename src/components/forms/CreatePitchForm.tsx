"use client";

import { ArrowLeft, Upload, ChevronRight, Info } from 'lucide-react';
import { useState } from 'react';

interface CreatePitchFormProps {
  onBack: () => void;
}

export function CreatePitchForm({ onBack }: CreatePitchFormProps) {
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
          <h2 className="text-white">Create New Pitch</h2>
        </div>
      </header>

      {/* Form Content */}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Info Text */}
        <p className="text-white/60 text-sm">
          Fill out the relevant sections and upload media showcasing your skills, 
          vision or pitch. Be Thoughtfully precise. Doing so& forthcoming. This is a tool 
          to find and onboard your crew, the content you upload will be used by interests 
          and media highlighting its need.
        </p>

        {/* Pitch Thumbnail */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Pitch thumbnail
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <div className="bg-[#1E293B] border-2 border-dashed border-white/20 rounded-lg p-12 flex flex-col items-center justify-center hover:border-[#D4AF37] transition-colors cursor-pointer">
            <Upload className="w-8 h-8 text-white/40 mb-2" />
            <span className="text-white/60 text-sm">Upload video or image here</span>
          </div>
        </div>

        {/* Pitch Name */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Pitch name
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <input
            type="text"
            placeholder="Enter a clear and concise title for your pitch that reflect..."
            className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
            maxLength={50}
          />
          <span className="text-white/40 text-xs">0/50</span>
        </div>

        {/* Pitch Description */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Pitch description
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <textarea
            placeholder="Write about the purpose or concept in your pitch. Write the pitch hoping to attract or go deeper. Be thoughtful with what you tell in how you tell it ensure what you present what's consistent and makes highlighting its need."
            className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37] min-h-[120px] resize-none"
            maxLength={500}
          />
          <span className="text-white/40 text-xs">0/500</span>
        </div>

        {/* Your Profession for the Pitch */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Your profession for the pitch
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white/60 flex items-center justify-between hover:border-[#D4AF37] transition-colors">
            <span>Select your professions</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* About You */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            About you
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <textarea
            placeholder="Write a brief about you and your relation with this pitch."
            className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37] min-h-[100px] resize-none"
            maxLength={300}
          />
          <span className="text-white/40 text-xs">0/300</span>
        </div>

        {/* Synopsis */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Synopsis
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <textarea
            placeholder="Provide a brief overview or summary here. For pitches, this provides a short overview of your project or idea. For film experience, the synopsis could be a summary of your expertise or notable projects, if you're seeking a product or a story, share."
            className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37] min-h-[120px] resize-none"
            maxLength={500}
          />
          <span className="text-white/40 text-xs">0/500</span>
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

        {/* Genre */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Genre
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white/60 flex items-center justify-between hover:border-[#D4AF37] transition-colors">
            <span>Select genre</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Desired Professions for the Pitch */}
        <div className="space-y-2">
          <label className="text-white flex items-center gap-2">
            Desired professions for the pitch
            <Info className="w-4 h-4 text-white/40" />
          </label>
          <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white/60 flex items-center justify-between hover:border-[#D4AF37] transition-colors">
            <span>Select the required professions for this pitch</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Expandable Sections */}
        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            All about your content
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Upload Images
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Upload videos
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Upload audio file
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Upload location images
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Similar content references
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Character details
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Cast and crew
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

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Budget
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Project timeline
            <Info className="w-4 h-4 text-white/40" />
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-3 text-white flex items-center justify-between hover:border-[#D4AF37] transition-colors">
          <span className="flex items-center gap-2">
            Pitch Message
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
          Create Pitch
        </button>
      </div>
    </div>
  );
}
