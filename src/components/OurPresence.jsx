import React from 'react';

export default function OurPresence() {
  const outlets = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
      caption: "Woman and Man Dining"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
      caption: "Waiter Taking Order"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80",
      caption: "Group Having Drinks"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
      caption: "Chef and Waiter Pose"
    }
  ];

  return (
    <section id="presence" className="py-12 bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E2A47]">
            Our Presence
          </h2>
        </div>

        {/* 4 Square Photos Horizontal Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {outlets.map((item) => (
            <div 
              key={item.id}
              className="aspect-square rounded-[14px] overflow-hidden bg-slate-200 shadow-custom border border-slate-200/80 group hover:shadow-lg transition-all duration-300"
            >
              <img 
                src={item.image} 
                alt={item.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
