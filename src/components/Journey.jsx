import React from 'react';
import { Store, Building, ChefHat, Award, MapPin, Sparkles, Shield, Send } from 'lucide-react';

export default function Journey() {
  const topMilestones = [
    {
      year: "2018",
      title: "1st Outlet",
      subtitle: "Standardizing South Indian Taste",
      icon: Store,
      badge: "Inception",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80"
    },
    {
      year: "2019",
      title: "Directing Outlets",
      subtitle: "Company Brand Expansion",
      icon: Building,
      badge: "Brand Outlets",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80"
    },
    {
      year: "2020",
      title: "Central Kitchen",
      subtitle: "Centralized kitchen setup in Vadodara",
      icon: ChefHat,
      badge: "Master Kitchen",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=400&q=80"
    },
    {
      year: "2021",
      title: "Franchise Reach",
      subtitle: "Directing Franchises & Master Outlets",
      icon: Award,
      badge: "Master Outlets",
      image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=400&q=80"
    }
  ];

  const bottomMilestones = [
    {
      year: "2022",
      title: "Maharashtra Footprint",
      subtitle: "Expanding footprints into Maharashtra",
      icon: MapPin,
      badge: "Interstate",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80"
    },
    {
      year: "2023",
      title: "50th Outlet Milestone",
      subtitle: "Launching 50th Outlet & Express Brand",
      icon: Sparkles,
      badge: "50 Outlets",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80"
    },
    {
      year: "2024",
      title: "DNH Hospitality",
      subtitle: "Launching DNH Hospitality Franchise Brand",
      icon: Shield,
      badge: "Franchise Brand",
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=400&q=80"
    },
    {
      year: "2025",
      title: "Future of Expansion",
      subtitle: "100+ Outlets Pan India Drone Delivery Vision",
      icon: Send,
      badge: "Drone Vision",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <section id="story" className="py-14 bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Infographic Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E2A47]">
            <span className="text-[#DC2626] font-extrabold">DN Snacks Xpress</span> – A Journey of Taste &amp; Trust
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Our milestone timeline from inception in 2018 to nationwide expansion in 2025.
          </p>
        </div>

        {/* Infographic Roadmap */}
        <div className="relative space-y-10">
          
          {/* Top Row: 2018 - 2021 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topMilestones.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white rounded-[16px] p-4 border border-slate-200/80 shadow-custom hover:shadow-md transition-all group"
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="bg-[#DC2626] text-white font-extrabold text-xs px-2.5 py-0.5 rounded-full">
                      {item.year}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#0E2A47] text-[#F59E0B] flex items-center justify-center">
                      <IconComp className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-extrabold text-sm text-[#0E2A47] group-hover:text-[#DC2626] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    {item.subtitle}
                  </p>

                  <div className="mt-3 aspect-[16/9] rounded-[10px] overflow-hidden bg-slate-100 border border-slate-200">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Serpentine Connecting Line */}
          <div className="hidden lg:block relative py-2">
            <div className="w-full h-1 bg-gradient-to-r from-[#DC2626] via-[#0E2A47] to-[#F59E0B] rounded-full opacity-30"></div>
          </div>

          {/* Bottom Row: 2022 - 2025 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bottomMilestones.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white rounded-[16px] p-4 border border-slate-200/80 shadow-custom hover:shadow-md transition-all group"
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="bg-[#DC2626] text-white font-extrabold text-xs px-2.5 py-0.5 rounded-full">
                      {item.year}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#0E2A47] text-[#F59E0B] flex items-center justify-center">
                      <IconComp className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-extrabold text-sm text-[#0E2A47] group-hover:text-[#DC2626] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    {item.subtitle}
                  </p>

                  <div className="mt-3 aspect-[16/9] rounded-[10px] overflow-hidden bg-slate-100 border border-slate-200">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
