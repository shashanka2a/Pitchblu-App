"use client";

import { Home, Users, Plus, MessageCircle, User, LogOut } from 'lucide-react';
import { NavItem } from '@/app/page';
import { ImageWithFallback } from './figma/ImageWithFallback';
import profilePic from '@/assets/1baac673a44c4a290dbca35f79d28da5ce0d1d09.png';

interface DesktopSidebarProps {
  activeTab: NavItem;
  onTabChange: (tab: NavItem) => void;
}

export function DesktopSidebar({ activeTab, onTabChange }: DesktopSidebarProps) {
  const navItems = [
    { id: 'space' as NavItem, icon: Home, label: 'Space' },
    { id: 'circle' as NavItem, icon: Users, label: 'My Circle' },
    { id: 'create' as NavItem, icon: Plus, label: 'Create' },
    { id: 'chat' as NavItem, icon: MessageCircle, label: 'Chat' },
    { id: 'profile' as NavItem, icon: User, label: 'Profile' },
  ];

  return (
    <aside className="hidden lg:block fixed left-0 top-0 bottom-0 w-64 bg-[#0F1E33] border-r border-white/10 z-40">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <h1 className="text-white">
            Pitch<span className="text-[#D4AF37]">blu</span>
          </h1>
        </div>

        {/* Profile Card */}
        <div className="p-4 border-b border-white/10">
          <div className="bg-[#1A2942] rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <ImageWithFallback 
                src={profilePic}
                alt="Shashank J"
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-white truncate">Shashank J</h3>
                <p className="text-white/60 text-sm">@shashank</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
              <div className="text-center">
                <div className="text-[#D4AF37]">0</div>
                <div className="text-white/60 text-xs">Posts</div>
              </div>
              <div className="text-center">
                <div className="text-[#D4AF37]">0</div>
                <div className="text-white/60 text-xs">Circle</div>
              </div>
              <div className="text-center">
                <div className="text-[#D4AF37]">0</div>
                <div className="text-white/60 text-xs">Pitches</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive 
                      ? 'bg-[#D4AF37] text-[#0A1628]' 
                      : 'text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                  <span className={isActive ? '' : ''}>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-white/10">
          <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#D4AF37] text-[#0A1628] rounded-lg hover:bg-[#C4A137] transition-colors">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}