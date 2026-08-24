import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hospitality() {
  const benefits = [
    {
      id: 1,
      type: "text",
      graphic: "0%",
      title: "Unconditional 0% Royalty",
      description: "Retain 100% of your earnings with our unconditional 0% royalty model and low aggregator commissions, ensuring every sale contributes directly to your bottom line."
    },
    {
      id: 2,
      type: "image",
      graphic: "/benefit-chef.png",
      title: "Operational Simplicity (Chef-less Model)",
      description: "Eliminate the complexity of high-skill hiring with our chef-less model, designed for consistency and ease of management without the need for specialized culinary staff."
    },
    {
      id: 3,
      type: "text",
      graphic: "25 Years",
      title: "25 Years of Trusted Excellence",
      description: "Partner with a brand built on 25 years of legacy, offering a proven foundation of expertise and stability in the hospitality industry."
    },
    {
      id: 4,
      type: "image",
      graphic: "/benefit-fofo.png",
      title: "Total Ownership (FOFO Model)",
      description: "Experience 100% autonomy through our Franchise Owned, Franchise Operated (FOFO) model, giving you full control over your business operations and local success."
    },
    {
      id: 5,
      type: "image",
      graphic: "/benefit-growth.png",
      title: "Strategic Mass-Premium Growth",
      description: "Drive high returns with low capex through a mass-premium pricing strategy and a diverse menu spanning more than 7 global cuisines."
    }
  ];

  return (
    <section id="hospitality" className="py-16 bg-[#DAD5CB] text-[#0A2230]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-extrabold text-[#0A2230] text-center mb-14 tracking-tight">
          Benefits of Partnering with DN Hospitality
        </h2>

        {/* 5 Columns Grid (Exact Match to Reference Image) */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 items-start">
          {benefits.map((item) => (
            <div key={item.id} className="flex flex-col text-left group">
              
              {/* Graphic / Icon Container */}
              <div className="h-16 flex items-end mb-2">
                {item.type === "text" ? (
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#0A2230] tracking-tight leading-none">
                    {item.graphic}
                  </span>
                ) : (
                  <img 
                    src={item.graphic} 
                    alt={item.title} 
                    className="h-12 w-auto object-contain"
                  />
                )}
              </div>

              {/* Title with Underline */}
              <div className="border-b border-slate-500/50 pb-2 mb-3">
                <h3 className="font-bold text-xs sm:text-sm text-[#0A2230] leading-snug group-hover:text-[#DC2626] transition-colors">
                  {item.title}
                </h3>
              </div>

              {/* Description Paragraph */}
              <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed font-normal">
                {item.description}
              </p>

            </div>
          ))}
        </div>

        {/* Center Action Button */}
        <div className="pt-12 text-center">
          <a 
            href="#contact" 
            className="bg-[#F59E0B] hover:bg-[#e08e00] text-[#0A2230] font-extrabold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider shadow-sm hover:shadow-md transition-all inline-flex items-center gap-2"
          >
            <span>MORE ABOUT US</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
