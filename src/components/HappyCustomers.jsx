import React from 'react';
import { Star } from 'lucide-react';

export default function HappyCustomers() {
  const reviews = [
    {
      id: 1,
      name: "Priya Sharma",
      email: "priyasharma@example.com",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      rating: 5
    },
    {
      id: 2,
      name: "Rajesh Patel",
      email: "rajeshpatel@example.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      rating: 5
    },
    {
      id: 3,
      name: "Ananya Mehta",
      email: "ananyamehta@example.com",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      rating: 5
    },
    {
      id: 4,
      name: "Vikram Joshi",
      email: "vikramjoshi@example.com",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      rating: 5
    }
  ];

  return (
    <section className="py-14 bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E2A47]">
            Happy Customers
          </h2>
        </div>

        {/* 4 Testimonial Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((item) => (
            <div 
              key={item.id}
              className="bg-white rounded-[14px] p-6 shadow-custom border border-slate-200/80 flex flex-col items-center text-center justify-between hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col items-center w-full">
                {/* Circular Avatar */}
                <div className="w-16 h-16 rounded-full overflow-hidden p-0.5 bg-slate-200 shadow-sm mb-4">
                  <img 
                    src={item.avatar} 
                    alt={item.name}
                    className="w-full h-full object-cover rounded-full" 
                  />
                </div>

                {/* 5 Rating Stars */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>

                {/* Review Quote */}
                <p className="text-xs text-slate-500 leading-relaxed font-normal mb-6">
                  "{item.quote}"
                </p>
              </div>

              {/* Customer Info */}
              <div className="pt-3 border-t border-slate-100 w-full">
                <h3 className="font-bold text-xs text-[#0E2A47]">
                  {item.name}
                </h3>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">
                  {item.email}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
