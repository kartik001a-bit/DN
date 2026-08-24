import React from 'react';

export default function BestSellers() {
  const products = [
    {
      id: 1,
      title: "Street Food (Momo)",
      description: "Beetroot water spinach okra water chestnut ricebean pea.",
      image: "/bestseller-1.png"
    },
    {
      id: 2,
      title: "North Indian (Gravies)",
      description: "Water spinach arugula pea tatsoi aubergine spring onion.",
      image: "/bestseller-2.png"
    },
    {
      id: 3,
      title: "Bakery (Patties)",
      description: "Dandelion zucchini burdock yarrow chickpea dandelion sorrel.",
      image: "/bestseller-3.png"
    }
  ];

  return (
    <section id="menu" className="py-14 lg:py-18 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Title Block (Exact Match to Reference Image) */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0A2230] tracking-tight">
              Best Sellers
            </h2>
            
            <p className="text-slate-500 text-xs sm:text-sm font-medium">
              Taste the Legacy, Trust the Legacy.
            </p>

            <div className="pt-2">
              <a 
                href="#menu" 
                className="bg-[#F59E0B] hover:bg-[#e08e00] text-[#0A2230] font-extrabold px-7 py-2.5 rounded-full text-xs uppercase tracking-wider shadow-sm hover:shadow-md transition-all inline-block"
              >
                SEE MORE
              </a>
            </div>
          </div>

          {/* Right Product Grid (3 Cards - Exact Match to Reference Image) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {products.map((item) => (
              <div 
                key={item.id}
                className="flex flex-col items-center group cursor-pointer"
              >
                {/* Rounded Photo */}
                <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-slate-100 shadow-sm border border-slate-200/60 group-hover:shadow-md transition-all">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Centered Title */}
                <h3 className="font-extrabold text-sm sm:text-base text-[#0A2230] mt-3.5 text-center group-hover:text-[#F59E0B] transition-colors">
                  {item.title}
                </h3>

                {/* Centered Description */}
                <p className="text-[11px] sm:text-xs text-slate-400 text-center mt-1 leading-snug max-w-xs">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
