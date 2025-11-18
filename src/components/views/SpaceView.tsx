"use client";

import { Bell, Search, SlidersHorizontal } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useState } from 'react';

export function SpaceView() {
  const tabs = ['Pitch', 'Hire', 'Place'];
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const pitchPosts = [
    {
      id: 1,
      authorName: 'Sravan Kumar',
      authorRole: 'Actor, AD, Writer',
      authorAvatar: 'https://images.unsplash.com/photo-1676304918177-d60a7e1c7218?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmaWxtbWFrZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjM0NDE1NTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Open to collaborate with anyone for Aspiring Film Maker with Heartfully. I Will Be With Any role Just I Want To Be in Film Making Process',
      image: 'https://images.unsplash.com/photo-1676304918177-d60a7e1c7218?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmaWxtbWFrZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjM0NDE1NTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 2,
      authorName: 'Arjun Menon',
      authorRole: 'Director, Cinematographer',
      authorAvatar: 'https://images.unsplash.com/photo-1745426358430-7d88183c1b90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaW5lbWElMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYzNDQxNTU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Looking for talented actors for an upcoming indie film project. Story-driven narrative exploring family dynamics in modern India.',
      image: 'https://images.unsplash.com/photo-1745426358430-7d88183c1b90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaW5lbWElMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYzNDQxNTU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      authorName: 'Priya Sharma',
      authorRole: 'Producer, Writer',
      authorAvatar: 'https://images.unsplash.com/photo-1615227469817-7da01e4b9889?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBhY3RvciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MzQ0MTU1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Seeking crew members for short film production in Mumbai. Need sound engineers, editors, and production assistants.',
      image: 'https://images.unsplash.com/photo-1615227469817-7da01e4b9889?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBhY3RvciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MzQ0MTU1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const hirePosts = [
    {
      id: 1,
      title: 'I NEED AN ANIMATOR from HYDERABAD',
      authorName: 'Srikanth Sulthan',
      authorAvatar: 'https://images.unsplash.com/photo-1676304918177-d60a7e1c7218?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmaWxtbWFrZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjM0NDE1NTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Looking for a skilled animator for an upcoming animated short film project. Must be based in Hyderabad.',
      image: 'https://images.unsplash.com/photo-1600447766334-36a93f35a21d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltYXRpb24lMjBzdHVkaW8lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYzMzQ1NDQ4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 2,
      title: 'Seeking Production Team for Web Series',
      authorName: 'Arjun Menon',
      authorAvatar: 'https://images.unsplash.com/photo-1745426358430-7d88183c1b90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaW5lbWElMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYzNDQxNTU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Need experienced cinematographer, sound designer, and editor for upcoming web series shoot in Mumbai.',
      image: 'https://images.unsplash.com/photo-1612544409025-e1f6a56c1152?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwcHJvZHVjdGlvbiUyMGNyZXd8ZW58MXx8fHwxNzYzMzg4NTc5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      title: 'Film Editor Needed - Thriller Genre',
      authorName: 'Priya Sharma',
      authorAvatar: 'https://images.unsplash.com/photo-1615227469817-7da01e4b9889?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBhY3RvciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MzQ0MTU1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Looking for a creative editor with experience in thriller genre. Must have portfolio with similar work.',
      image: 'https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0aW9uJTIwc3R1ZGlvfGVufDF8fHx8MTc2MzQ0MTY0OXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const placePosts = [
    {
      id: 1,
      title: 'Three BHK flat fr Shoots',
      location: 'Hyderabad',
      price: '₹5000',
      priceUnit: '/Day',
      description: 'Its three bhk flat Vth balcony including terrace available ideal for shortfilms, Webseries, ad shoots, also available amenities nd near to metro mid off city easy to...',
      image: 'https://images.unsplash.com/photo-1663985139222-6af2f8646104?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjM0NDE2NDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 2,
      title: 'Independent middle class house',
      location: 'Mumbai',
      price: '₹8000',
      priceUnit: '/Day',
      description: 'Spacious independent house perfect for film shoots. Traditional middle-class Indian home setup with courtyard and multiple rooms.',
      image: 'https://images.unsplash.com/photo-1681728682585-bfedb52ff6be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2MzQ0MTY0OXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      title: 'Professional Studio Space',
      location: 'Bangalore',
      price: '₹15000',
      priceUnit: '/Day',
      description: 'Fully equipped studio with lighting, green screen, and sound isolation. Perfect for web series and commercial shoots.',
      image: 'https://images.unsplash.com/photo-1625765362026-654dd71d07c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwc3R1ZGlvJTIwc3BhY2V8ZW58MXx8fHwxNzYzNDQxNjQ4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const posts = activeTabIndex === 0 ? pitchPosts : activeTabIndex === 1 ? hirePosts : placePosts;

  return (
    <div className="min-h-screen bg-[#0A1628]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#0F1E33]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h2 className="text-white">
            Pitch<span className="text-[#D4AF37]">blu</span>
          </h2>
          <button className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/5 rounded-lg transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#D4AF37] rounded-full"></span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto px-4 pb-4 flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-[#1E293B] border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
          <button className="w-12 h-12 flex items-center justify-center bg-[#D4AF37] rounded-xl hover:bg-[#C4A137] transition-colors">
            <SlidersHorizontal className="w-5 h-5 text-[#0A1628]" />
          </button>
        </div>
      </header>

      {/* Section Title and Tabs */}
      <div className="sticky top-[136px] z-20 bg-[#0A1628] border-b border-white/10 pb-3">
        <div className="max-w-4xl mx-auto px-4 pt-4">
          <h3 className="text-white mb-3">My Space</h3>
          <div className="grid grid-cols-3 gap-3">
            {tabs.map((tab, index) => (
              <button
                key={tab}
                className={`py-3 rounded-2xl transition-all text-center ${
                  index === activeTabIndex
                    ? 'bg-[#D4AF37] text-[#0A1628]'
                    : 'bg-[#1E293B] text-white/60 hover:bg-[#2A3A4B]'
                }`}
                onClick={() => setActiveTabIndex(index)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-[#1E293B] rounded-lg overflow-hidden border border-white/5">
              {/* Post Image */}
              <div className="relative aspect-video">
                <ImageWithFallback 
                  src={post.image} 
                  alt={'title' in post ? post.title : post.authorName}
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Post Content */}
              <div className="p-6">
                {/* Title for Hire/Place posts */}
                {activeTabIndex !== 0 && 'title' in post && (
                  <h3 className="text-white mb-2">{post.title}</h3>
                )}
                
                {/* Role for Pitch posts */}
                {activeTabIndex === 0 && 'authorRole' in post && (
                  <h3 className="text-white mb-2">{post.authorRole}</h3>
                )}
                
                <p className="text-white/70 mb-4">
                  {post.description}
                </p>
                
                {/* Place-specific pricing and location */}
                {activeTabIndex === 2 && 'location' in post && 'price' in post && (
                  <div className="flex items-center justify-between pt-4 border-t border-white/10 mb-4">
                    <div className="flex items-center gap-2 text-white">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{post.location}</span>
                    </div>
                    <div className="text-white">
                      <span className="text-[#D4AF37]">{post.price}</span>
                      <span className="text-white/60">{post.priceUnit}</span>
                    </div>
                  </div>
                )}
                
                {/* Author Info */}
                {'authorName' in post && (
                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    {'authorAvatar' in post && (
                      <ImageWithFallback 
                        src={post.authorAvatar}
                        alt={post.authorName}
                        width={40}
                        height={40}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    )}
                    <span className="text-white">{post.authorName}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}