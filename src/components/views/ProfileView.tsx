"use client";

import { User, MapPin, Briefcase, FileText, Settings } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import profilePic from '@/assets/1baac673a44c4a290dbca35f79d28da5ce0d1d09.png';

export function ProfileView() {
  const stats = [
    { label: 'Posts & Stats', value: '0' },
    { label: 'Circle', value: '0' },
    { label: 'Pitches', value: '0' },
  ];

  return (
    <div className="min-h-screen bg-[#0A1628]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#0F1E33]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h2 className="text-white">Profile</h2>
          <button className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/5 rounded-lg transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Profile Card */}
        <div className="bg-[#1E293B] rounded-lg overflow-hidden mb-6">
          {/* Cover Photo */}
          <div className="h-32 bg-gradient-to-r from-[#D4AF37] to-[#C4A137]"></div>
          
          {/* Profile Info */}
          <div className="px-6 pb-6">
            <div className="flex items-end gap-4 -mt-12 mb-4">
              <ImageWithFallback 
                src={profilePic}
                alt="Shashank J"
                width={96}
                height={96}
                className="w-24 h-24 rounded-full border-4 border-[#1E293B] object-cover"
              />
            </div>
            
            <h2 className="text-white mb-1">Shashank J</h2>
            <p className="text-white/60 mb-4">@shashank</p>

            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-white/10">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-[#D4AF37] mb-1">{stat.value}</div>
                  <div className="text-white/60 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Info Sections */}
        <div className="space-y-4">
          {/* My Professions */}
          <div className="bg-[#1E293B] rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <Briefcase className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="text-white">My Professions</h3>
            </div>
            <p className="text-white/60">No professions added yet</p>
          </div>

          {/* Brief Bio */}
          <div className="bg-[#1E293B] rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <FileText className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="text-white">Brief Bio</h3>
            </div>
            <p className="text-white/60">Tell others about yourself...</p>
          </div>

          {/* Additional Info */}
          <div className="bg-[#1E293B] rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <MapPin className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="text-white">Additional Info</h3>
            </div>
            <div className="space-y-2 text-white/60">
              <p>Location: Not specified</p>
              <p>Industry: Entertainment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}