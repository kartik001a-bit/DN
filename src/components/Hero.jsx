import React from 'react';
import foodlogo from '../assets/foodlogo.png';
import frame1 from '../assets/frame1.png';
import frame2 from '../assets/frame2.png';
import frame3 from '../assets/frame3.png';
import frame4 from '../assets/frame4.png';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-r from-[#F2F6F9] via-[#EDF3F8] to-[#E5EDF4] overflow-hidden min-h-[450px] lg:min-h-[480px] flex items-center"
    >

      {/* Main food image */}
      <div
        className="absolute inset-0 bg-no-repeat bg-right bg-cover"
        style={{ backgroundImage: `url('${foodlogo}')` }}
      ></div>


      {/* Text */}
      <div className="absolute top-26 left-16">
        <h1 className="text-[40px] lending-tight font-Lato text-[#262626] size-164">
          Top 100 Five-Ingredient Dinners
        </h1>

        <p className="mt-4 max-w-sm text-[#262626] font-Lato size-27 top-0 left-18">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

      </div>

       <div className="absolute left-16 top-65 flex items-center gap-4 z-10">
          <img src={frame1} alt="Frame 1" className="w-58" />
          <img src={frame2} alt="Frame 2" className="w-58" />
          <img src={frame3} alt="Frame 3" className="w-58" />
          <img src={frame4} alt="Frame 4" className="w-58" />
        </div>

    </section>
  );
}