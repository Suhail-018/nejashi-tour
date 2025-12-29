'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { MapPin, Info, Plane, Coffee, Star, Church } from 'lucide-react';
import { useTranslations } from 'next-intl';

const ItineraryMap: React.FC = () => {
  const t = useTranslations();

  const locations = [
    {
      id: 'airport',
      name: 'Alula Aba Nega Airport',
      x: 20, y: 80,
      icon: <Plane className="w-4 h-4" />,
      desc: t('itinerary.events.0.items.0.desc'),
      day: 1
    },
    {
      id: 'mekelle',
      name: 'Mekelle City (Hotels)',
      x: 40, y: 60,
      icon: <Coffee className="w-4 h-4" />,
      desc: t('itinerary.events.0.items.2.desc'),
      day: 1
    },
    {
      id: 'negash',
      name: 'Al-Najashi Mosque',
      x: 80, y: 20,
      icon: <Star className="w-4 h-4" />,
      desc: t('itinerary.events.1.items.0.desc'),
      day: 2
    },
    {
      id: 'wukro',
      name: 'Wukro Historical Site',
      x: 70, y: 45,
      icon: <Church className="w-4 h-4" />,
      desc: t('itinerary.events.1.items.3.desc'),
      day: 2
    }
  ];

  const [activeLoc, setActiveLoc] = useState(locations[2]);

  return (
    <div className="relative w-full bg-white rounded-[40px] shadow-2xl overflow-hidden border border-stone-100 font-sans">
      {/* Header Overlay */}
      <div className="absolute top-0 left-0 right-0 z-20 p-8 bg-linear-to-b from-white/90 via-white/50 to-transparent pointer-events-none">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-3xl font-black text-gray-800 flex items-center gap-3 drop-shadow-sm">
              <MapPin className="text-primary w-8 h-8" />
              {t('map.title')}
            </h3>
            <p className="text-base text-gray-600 font-medium ml-11">{t('map.subtitle')}</p>
          </div>
          <div className="flex gap-2 pointer-events-auto">
            <span className="px-4 py-1.5 bg-white/80 backdrop-blur-md text-primary text-xs font-bold rounded-full uppercase tracking-wider shadow-sm border border-teal-100">{t('map.region')}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-162.5">
        {/* Visual Map Area (Collage) */}
        <div className="lg:col-span-8 relative bg-[#f4f1ea] overflow-hidden group border-r border-stone-200">
           {/* LAYER 1: Base Map Texture */}
           <div className="absolute inset-0">
             <Image 
               src="/images/imagetoaddformappingedited.jpg" 
               alt="Tigray Region Map Base" 
               fill 
               className="object-cover"
             />
             {/* Subtle gradient to ensure pins pop, but no heavy mixing */}
             <div className="absolute inset-0 bg-black/5"></div>
           </div>
           
           {/* LAYER 2: SVG Route Overlay - The 'Sketch' */}
           <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full z-10 drop-shadow-lg pointer-events-none">
             {/* Dashed 'Planned' Route */}
             <path 
               d="M 20 80 Q 35 70, 40 60 T 70 45 T 80 20" 
               fill="none" 
               stroke="#ffffff" 
               strokeWidth="2" 
               strokeDasharray="4 4"
               className="opacity-70"
             />
             {/* Animated 'Active' Route */}
             <path 
               d="M 20 80 Q 35 70, 40 60 T 70 45 T 80 20" 
               fill="none" 
               stroke="#00A991" 
               strokeWidth="1.2" 
               strokeLinecap="round"
               className="animate-drawPath"
             />
           </svg>
            
           {/* LAYER 3: Interactive Markers */}
           <div className="absolute inset-0 z-20">
            {locations.map((loc) => (
              <div 
                key={loc.id} 
                onClick={() => setActiveLoc(loc)}
                className="absolute cursor-pointer group/marker transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
              >
                {/* Pulse Effect */}
                <div className={`absolute inset-0 rounded-full bg-primary ${activeLoc.id === loc.id ? 'animate-ping opacity-40' : 'opacity-0'} w-12 h-12 -m-3`}></div>
                
                {/* Pin Icon */}
                <div className={`relative w-8 h-8 md:w-10 md:h-10 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 border-2 ${
                  activeLoc.id === loc.id 
                    ? 'bg-primary border-white text-white scale-110' 
                    : 'bg-white border-gray-100 text-gray-400 hover:bg-primary hover:text-white hover:border-primary'
                }`}>
                  {React.cloneElement(loc.icon as React.ReactElement<any>, { className: "w-4 h-4 md:w-5 md:h-5" })}
                </div>

                {/* Label */}
                <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 px-4 py-1.5 bg-white/90 backdrop-blur-md text-gray-800 text-xs font-bold rounded-xl shadow-lg whitespace-nowrap transition-all duration-300 border border-gray-100 ${
                   activeLoc.id === loc.id ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 group-hover/marker:opacity-100 group-hover/marker:translate-y-0'
                }`}>
                  {loc.name}
                </div>
              </div>
            ))}
           </div>
        </div>

        {/* Sidebar / Details Panel */}
        <div className="lg:col-span-4 bg-white relative z-20 flex flex-col">
           {/* LAYER 1: Branding/Style Guide Image */}
           <div className="h-40 relative w-full shrink-0 overflow-hidden">
              <Image 
                src="/images/sampleformaping.png" 
                alt="Decorative Pattern" 
                fill 
                className="object-cover opacity-90 mix-blend-multiply" 
              />
              <div className="absolute inset-0 bg-linear-to-t from-white via-white/20 to-transparent"></div>
              
              {/* Day Indicator Overlay */}
              <div className="absolute bottom-4 left-8 flex items-end gap-2">
                 <span className="text-6xl font-black text-gray-800 leading-none">0{activeLoc.day}</span>
                 <span className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Day</span>
              </div>
           </div>

           {/* LAYER 2: Content Info */}
           <div className="flex-1 px-8 py-6 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                 <div className="p-2 bg-teal-50 text-primary rounded-lg">
                    {React.cloneElement(activeLoc.icon as React.ReactElement<any>, { className: "w-5 h-5" })}
                 </div>
                 <h4 className="text-2xl font-bold text-gray-800">{activeLoc.name}</h4>
              </div>

              <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                {activeLoc.desc}
              </p>

              {/* LAYER 3: Context/Terrain Image (Distinct Structure) */}
              <div className="mt-auto">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Terrain View</p>
                <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-gray-100 shadow-sm group/terrain">
                  <Image 
                    src="/images/imagetoaddformapping1edited.jpg" 
                    alt="Terrain Detail" 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover/terrain:scale-110"
                  />
                  {/* Overlay info */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-white/90 backdrop-blur-sm border-t border-gray-100">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-gray-700">Elevation</span>
                      <span className="text-xs font-mono text-primary">2,200m</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <button className="w-full mt-6 py-3.5 rounded-xl bg-gray-900 text-white font-bold hover:bg-primary transition-colors flex items-center justify-center gap-2 group">
                  {t('map.viewDetails')}
                  <Info className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryMap;
