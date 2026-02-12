import React, { useState } from 'react';
import { Utensils, ShoppingBag, GraduationCap, Wine, ArrowRight, MapPin, BarChart3, Users } from 'lucide-react';

const LandingPage = () => {
  const [activeTab, setActiveTab] = useState('market');

  const stats = [
    { label: "Square Footage", value: "20,000", icon: <MapPin className="w-5 h-5" /> },
    { label: "Target Rev/Sq Ft", value: "$600", icon: <BarChart3 className="w-5 h-5" /> },
    { label: "Regional States", value: "28", icon: <Users className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-6 bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <span className="text-orange-600">taste</span>
          <span className="text-slate-400 font-light">|</span>
          <span className="text-slate-800 font-normal italic">स्वाद</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-slate-500">
          <a href="#concept" className="hover:text-orange-600 transition">Concept</a>
          <a href="#economics" className="hover:text-orange-600 transition">Economics</a>
          <a href="#map" className="hover:text-orange-600 transition">Zoning</a>
        </div>
        <button className="bg-slate-900 text-white px-6 py-2 text-sm font-bold hover:bg-orange-600 transition">
          INVESTOR PORTAL
        </button>
      </nav>

      {/* Hero Section */}
      <header className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Food Hall" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight">
            taste<span className="text-orange-500">.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-8 font-light leading-relaxed">
            The world’s first "Food Cathedral" dedicated to the 28 states of India. 
            A 20,000 sq. ft. cultural landmark for the modern era.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-orange-600 text-white px-10 py-4 rounded-sm font-bold text-lg flex items-center justify-center gap-2 hover:bg-orange-500 transition">
              VIEW BUSINESS PLAN <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="p-3 bg-orange-50 text-orange-600 rounded-full">
                {stat.icon}
              </div>
              <div>
                <p className="text-slate-500 text-sm uppercase tracking-wider">{stat.label}</p>
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The Pillars */}
      <section id="concept" className="py-24 max-w-6xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">The Tri-Pillar Ecosystem</h2>
          <p className="text-slate-500 max-w-2xl mx-auto italic">Bridging the gap between fine dining and artisanal retail.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "The Market", icon: <ShoppingBag />, desc: "High-margin, white-labeled pantry staples, single-origin spices, and regional homeware." },
            { title: "The Kitchens", icon: <Utensils />, desc: "Live 'theater' stations for Chaat, Tandoor, and Dosas, plus a premier sit-down thali anchor." },
            { title: "The Lab", icon: <GraduationCap />, desc: "Ticketed masterclasses and corporate events, driving high-loyalty community engagement." }
          ].map((pillar, i) => (
            <div key={i} className="bg-white p-10 border border-slate-200 hover:border-orange-500 transition-colors group">
              <div className="mb-6 text-orange-600 group-hover:scale-110 transition-transform">{pillar.icon}</div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">{pillar.title}</h3>
              <p className="text-slate-600 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Zoning Map Simulation */}
      <section id="map" className="py-24 bg-slate-100">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 italic">20,000 Sq. Ft. of Discovery</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Strategic floor-planning designed to maximize <strong>Dwell Time</strong>. 
                Our "Zoning" ensures customers flow from the aroma of the Chai bar into 
                high-margin retail zones, concluding with premium dining.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="w-6 h-6 bg-orange-200 rounded text-orange-700 flex items-center justify-center text-xs font-bold">01</div>
                  <span><strong>Spice Apothecary:</strong> Interactive grinding stations.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-6 h-6 bg-orange-200 rounded text-orange-700 flex items-center justify-center text-xs font-bold">02</div>
                  <span><strong>The Tandoor Pit:</strong> 360-degree glass viewing gallery.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-6 h-6 bg-orange-200 rounded text-orange-700 flex items-center justify-center text-xs font-bold">03</div>
                  <span><strong>The Liquid Gold Bar:</strong> Curated Indian Whiskies & Gins.</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-4 shadow-2xl rounded-lg border border-slate-200 aspect-square flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-slate-50 grid grid-cols-4 grid-rows-4 gap-2 p-8">
                   <div className="col-span-2 row-span-1 bg-orange-100 border border-orange-200 rounded flex items-center justify-center text-[10px] font-bold text-orange-800">MARKET: NORTH</div>
                   <div className="col-span-1 row-span-2 bg-slate-200 border border-slate-300 rounded flex items-center justify-center text-[10px] font-bold text-slate-500 uppercase">THE LAB</div>
                   <div className="col-span-1 row-span-1 bg-orange-100 border border-orange-200 rounded flex items-center justify-center text-[10px] font-bold text-orange-800">MARKET: SOUTH</div>
                   <div className="col-span-2 row-span-2 bg-orange-500 border border-orange-600 rounded flex items-center justify-center text-sm font-bold text-white uppercase">THE CENTRAL CHAAT ISLAND</div>
                   <div className="col-span-1 row-span-1 bg-slate-900 border border-black rounded flex items-center justify-center text-[10px] font-bold text-white uppercase">BAR</div>
                   <div className="col-span-3 row-span-1 bg-slate-100 border border-slate-300 rounded flex items-center justify-center text-[10px] font-bold text-slate-500 uppercase">PREMIUM DINING ANCHOR</div>
                </div>
                <div className="z-10 text-slate-400 opacity-20 transform -rotate-45 text-4xl font-bold pointer-events-none">FLOOR PLAN PREVIEW</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20 px-8 text-center">
        <div className="text-3xl font-bold mb-6">taste<span className="text-orange-500">.</span></div>
        <p className="text-slate-400 mb-8 italic">The next evolution of the global food hall.</p>
        <div className="flex justify-center gap-12 text-sm font-medium text-slate-500 uppercase tracking-widest">
           <span>New York</span>
           <span>London</span>
           <span>Dubai</span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
