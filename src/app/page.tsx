"use client";

import { useState } from 'react';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { DesktopSidebar } from '@/components/DesktopSidebar';
import { SpaceView } from '@/components/views/SpaceView';
import { MyCircleView } from '@/components/views/MyCircleView';
import { CreateView } from '@/components/views/CreateView';
import { ChatView } from '@/components/views/ChatView';
import { ProfileView } from '@/components/views/ProfileView';

export type NavItem = 'space' | 'circle' | 'create' | 'chat' | 'profile';

export default function Home() {
  const [activeTab, setActiveTab] = useState<NavItem>('space');

  const renderContent = () => {
    switch (activeTab) {
      case 'space':
        return <SpaceView />;
      case 'circle':
        return <MyCircleView />;
      case 'create':
        return <CreateView />;
      case 'chat':
        return <ChatView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <SpaceView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A1628]">
      {/* Desktop Sidebar - hidden on mobile */}
      <DesktopSidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      {/* Main Content */}
      <div className="lg:pl-64 pb-20 lg:pb-0">
        <main className="min-h-screen">
          {renderContent()}
        </main>
      </div>

      {/* Mobile Bottom Navigation - hidden on desktop */}
      <MobileBottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

