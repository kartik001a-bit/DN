import React, { useState } from 'react';
import { Play } from 'lucide-react';

export default function Socials() {
  const [activeTab, setActiveTab] = useState('INSTAGRAM');

  const socialPosts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=500&q=80",
      handle: "@dnhospitality",
      title: "Night View City Lights"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
      handle: "@foodie_vlogger",
      title: "Young Man Pink Tee"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=500&q=80",
      handle: "@queens_building",
      title: "Queen's Building Facade"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
      handle: "@cafe_workspace",
      title: "Laptop at Cafe"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
      handle: "@street_food_walk",
      title: "Street Walk Phone"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80",
      handle: "@grad_moments",
      title: "Graduation Cap & Pose"
    }
  ];

  return (
    <section id="socials" className="py-14 bg-[#EFECE6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grayish Container Wrapper */}
        <div className="bg-[#E5E1D7] rounded-[20px] p-6 sm:p-10 border border-slate-300/60 shadow-inner">
          
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-3xl font-extrabold text-[#0E2A47]">
              Socials
            </h2>
          </div>

          {/* Segmented Control Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-white/90 backdrop-blur-md p-1 rounded-full shadow-sm border border-slate-200 flex items-center gap-1">
              <button
                onClick={() => setActiveTab('INSTAGRAM')}
                className={`px-5 py-2 rounded-full text-xs font-extrabold transition-all duration-200 ${
                  activeTab === 'INSTAGRAM'
                    ? 'bg-[#F59E0B] text-[#0E2A47] shadow-sm'
                    : 'text-slate-600 hover:text-[#0E2A47]'
                }`}
              >
                INSTAGRAM
              </button>

              <button
                onClick={() => setActiveTab('TWITTER/FACEBOOK')}
                className={`px-5 py-2 rounded-full text-xs font-extrabold transition-all duration-200 ${
                  activeTab === 'TWITTER/FACEBOOK'
                    ? 'bg-[#F59E0B] text-[#0E2A47] shadow-sm'
                    : 'text-slate-600 hover:text-[#0E2A47]'
                }`}
              >
                TWITTER / FACEBOOK
              </button>

              <button
                onClick={() => setActiveTab('LINKEDIN')}
                className={`px-5 py-2 rounded-full text-xs font-extrabold transition-all duration-200 ${
                  activeTab === 'LINKEDIN'
                    ? 'bg-[#F59E0B] text-[#0E2A47] shadow-sm'
                    : 'text-slate-600 hover:text-[#0E2A47]'
                }`}
              >
                LINKEDIN
              </button>
            </div>
          </div>

          {/* 6 Vertical Posts Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {socialPosts.map((post) => (
              <div 
                key={post.id}
                className="relative aspect-[9/16] rounded-[14px] overflow-hidden shadow-md group border border-slate-300 bg-slate-900"
              >
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" 
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>

                {/* Top Badge */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                  <span className="text-[9px] bg-black/60 backdrop-blur-md text-white font-bold px-2 py-0.5 rounded-full border border-white/20 truncate">
                    {post.handle}
                  </span>
                  <div className="w-5 h-5 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                    <Play className="w-2.5 h-2.5 fill-white ml-0.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
