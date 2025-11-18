"use client";

import { Home, Users, Plus, MessageCircle, User } from 'lucide-react';
import { NavItem } from '@/app/page';

interface MobileBottomNavProps {
  activeTab: NavItem;
  onTabChange: (tab: NavItem) => void;
}

export function MobileBottomNav({ activeTab, onTabChange }: MobileBottomNavProps) {
  const tabs = [
    { id: 'space' as NavItem, icon: Home, label: 'Space' },
    { id: 'circle' as NavItem, icon: Users, label: 'My Circle' },
    { id: 'create' as NavItem, icon: Plus, label: 'Create', isSpecial: true },
    { id: 'chat' as NavItem, icon: MessageCircle, label: 'Chat' },
    { id: 'profile' as NavItem, icon: User, label: 'Profile' },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50">
      {/* Backdrop blur effect */}
      <div className="absolute inset-0 bg-[#0A1628]/80 backdrop-blur-md border-t border-white/10" />
      
      {/* Navigation items */}
      <div className="relative flex items-center justify-around px-4 py-3">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          // Special styling for Create button
          if (tab.isSpecial) {
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="flex flex-col items-center gap-1 relative -top-4"
                aria-label={tab.label}
              >
                <div className="w-14 h-14 bg-[#D4AF37] rounded-full flex items-center justify-center shadow-lg shadow-[#D4AF37]/20">
                  <Icon className="w-6 h-6 text-[#0A1628] stroke-[2.5]" />
                </div>
                <span className="text-[10px] text-white/80">{tab.label}</span>
              </button>
            );
          }

          // Regular nav items
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="flex flex-col items-center gap-1 min-w-[60px]"
              aria-label={tab.label}
            >
              <Icon 
                className={`w-6 h-6 transition-colors ${
                  isActive ? 'text-[#D4AF37]' : 'text-white'
                }`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`text-[10px] transition-colors ${
                isActive ? 'text-[#D4AF37]' : 'text-white/80'
              }`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
