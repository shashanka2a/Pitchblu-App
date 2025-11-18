"use client";

import { Briefcase, MessageSquare, MapPin } from 'lucide-react';
import { useState } from 'react';
import { CreateHireForm } from '../forms/CreateHireForm';
import { CreatePitchForm } from '../forms/CreatePitchForm';
import { ListSpaceForm } from '../forms/ListSpaceForm';

type FormView = 'menu' | 'hire' | 'pitch' | 'space';

export function CreateView() {
  const [currentView, setCurrentView] = useState<FormView>('menu');

  // If we're in a form view, show that form
  if (currentView === 'hire') {
    return <CreateHireForm onBack={() => setCurrentView('menu')} />;
  }

  if (currentView === 'pitch') {
    return <CreatePitchForm onBack={() => setCurrentView('menu')} />;
  }

  if (currentView === 'space') {
    return <ListSpaceForm onBack={() => setCurrentView('menu')} />;
  }

  const createOptions = [
    {
      icon: Briefcase,
      title: 'Create New Hire',
      description: 'Post a job opportunity and find the perfect candidate',
      color: '#D4AF37',
    },
    {
      icon: MessageSquare,
      title: 'Create New Pitch',
      description: 'Share your project or idea with the community',
      color: '#D4AF37',
    },
    {
      icon: MapPin,
      title: 'List a Space',
      description: 'Rent out your space to entertainment professionals',
      color: '#D4AF37',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0A1628]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#0F1E33]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h2 className="text-white">Create</h2>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid gap-4 md:grid-cols-3">
          {createOptions.map((option, index) => {
            const Icon = option.icon;
            const viewMap = {
              'Create New Hire': 'hire' as FormView,
              'Create New Pitch': 'pitch' as FormView,
              'List a Space': 'space' as FormView,
            };
            return (
              <button
                key={index}
                className="bg-[#1E293B] border-2 border-transparent hover:border-[#D4AF37] rounded-lg p-6 text-left transition-all group"
                onClick={() => setCurrentView(viewMap[option.title as keyof typeof viewMap])}
              >
                <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#D4AF37]/20 transition-colors">
                  <Icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h3 className="text-white mb-2">{option.title}</h3>
                <p className="text-white/60 text-sm">{option.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}