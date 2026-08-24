import React from 'react';

export default function Hero() {
  const gridImages = [
    {
      id: 1,
      src: "/hero-card-1.png",
      alt: "Reception Consultation"
    },
    {
      id: 2,
      src: "/hero-card-2.png",
      alt: "Front Desk Check In"
    },
    {
      id: 3,
      src: "/hero-card-3.png",
      alt: "Outdoor Patio Dining"
    },
    {
      id: 4,
      src: "/hero-card-4.png",
      alt: "Staff Hospitality Waiter"
    }
  ];

  return (
    <section id="home" className="relative bg-gradient-to-r from-[#F2F6F9] via-[#EDF3F8] to-[#E5EDF4] overflow-hidden min-h-[380px] lg:min-h-[420px] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Subtext, 4 Horizontal Photos */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4 pr-0 lg:pr-2">
            
            <h1 className="text-3xl sm:text-4xl md:text-[44px] font-semibold text-[#1A202C] leading-tight tracking-tight">
              Top 100 Five-Ingredient Dinners
            </h1>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            {/* 4 Horizontal Images Row (Exact extracted photos) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-3">
              {gridImages.map((img) => (
                <div 
                  key={img.id}
                  className="aspect-[4/3] rounded-[4px] overflow-hidden bg-slate-200 shadow-xs border border-slate-200/80"
                >
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Full-Bleed Top-View Indian Food Platter (Flush against section edges) */}
          <div className="lg:col-span-5 relative h-full flex justify-center lg:justify-end -mr-4 sm:-mr-6 lg:-mr-8 -my-8 lg:-my-10">
            <div className="w-full max-w-md lg:max-w-none h-full min-h-[360px] lg:min-h-[440px] overflow-hidden">
              <img 
                src="/hero-food-spread.png" 
                alt="Top 100 Five-Ingredient Dinners Feast Spread" 
                className="w-full h-full object-cover object-right"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
