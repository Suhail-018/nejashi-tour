
'use client';

import React from 'react';
import { ClipboardCheck, Hotel, PlaneTakeoff } from 'lucide-react';
import { useTranslations } from 'next-intl';

const Services: React.FC = () => {
  const t = useTranslations();

  const services = [
    { 
      title: t('nav.registration'), 
      desc: t('steps.step1Desc'), 
      icon: <ClipboardCheck className="w-8 h-8 text-[#00A991]" />,
      iconBg: 'bg-teal-50'
    },
    { 
      title: t('services.hotel'), 
      desc: t('services.hotelDesc'), 
      icon: <Hotel className="w-8 h-8 text-[#00A991]" />,
      iconBg: 'bg-teal-50'
    },
    { 
      title: t('services.shuttle'), 
      desc: t('services.shuttleDesc'), 
      icon: <PlaneTakeoff className="w-8 h-8 text-[#00A991]" />,
      iconBg: 'bg-teal-50'
    }
  ];

  return (
    <section className="py-20 bg-[#f0f9fa]">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 font-serif">{t('services.title')}</h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-16">{t('services.subtitle')}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center group cursor-pointer p-8 rounded-3xl transition-all duration-300 hover:bg-white/60 hover:backdrop-blur-md hover:shadow-xl hover:-translate-y-2 border border-transparent hover:border-white/50">
              <div className={`w-20 h-20 ${s.iconBg} rounded-3xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300 group-hover:bg-[#00A991] group-hover:text-white`}>
                {React.cloneElement(s.icon as React.ReactElement, { className: "w-8 h-8 text-[#00A991] group-hover:text-white transition-colors duration-300" })}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3 font-serif">{s.title}</h3>
              <p className="text-gray-500 max-w-xs">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
