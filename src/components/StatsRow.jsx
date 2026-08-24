import React from 'react';
import { Heart, Users, ThumbsUp, Repeat } from 'lucide-react';

export default function StatsRow() {
  const stats = [
    {
      id: 1,
      metric: "8 Crores+",
      label: "Taste Bliss",
      icon: Heart
    },
    {
      id: 2,
      metric: "2 Lakhs+",
      label: "Foodies Served",
      icon: Users
    },
    {
      id: 3,
      metric: "94.74%",
      label: "Total Satisfaction",
      icon: ThumbsUp
    },
    {
      id: 4,
      metric: "59%",
      label: "Repeat Customers",
      icon: Repeat
    }
  ];

  return (
    <section className="py-6 bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div 
                key={stat.id}
                className="bg-white px-5 py-4 rounded-full shadow-custom border border-slate-200/90 flex items-center gap-4 hover:shadow-md transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-full bg-slate-100 text-[#0E2A47] flex items-center justify-center shrink-0 border border-slate-200">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0E2A47] leading-none">
                    {stat.metric}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
