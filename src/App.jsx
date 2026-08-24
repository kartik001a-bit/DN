import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsRow from './components/StatsRow';
import Journey from './components/Journey';
import BestSellers from './components/BestSellers';
import OurPresence from './components/OurPresence';
import Socials from './components/Socials';
import HappyCustomers from './components/HappyCustomers';
import Hospitality from './components/Hospitality';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F3EE] font-['Poppins',sans-serif] text-slate-800 antialiased selection:bg-[#F59E0B] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <StatsRow />
        <Journey />
        <BestSellers />
        <OurPresence />
        <Socials />
        <HappyCustomers />
        <Hospitality />
      </main>
      <Footer />
    </div>
  );
}
