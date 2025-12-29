
'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

const BookingSteps: React.FC = () => {
  const t = useTranslations();

  const steps = [
    { id: '01', title: t('steps.step1Title'), desc: t('steps.step1Desc') },
    { id: '02', title: t('steps.step2Title'), desc: t('steps.step2Desc') },
    { id: '03', title: t('steps.step3Title'), desc: t('steps.step3Desc') },
    { id: '04', title: t('steps.step4Title'), desc: t('steps.step4Desc') },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">{t('steps.title')}</h2>
        <p className="text-gray-500 mb-20">{t('steps.subtitle')}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-12 start-[12%] end-[12%] h-[2px] border-t-2 border-dashed border-[#00A991]/30 -z-0"></div>
          
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center relative z-10">
              <div className="w-24 h-24 bg-white border-2 border-[#00A991] rounded-full flex items-center justify-center mb-8 shadow-lg">
                <span className="text-2xl font-bold text-[#00A991]">{step.id}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
              <p className="text-sm text-gray-500 max-w-[200px]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="absolute top-20 start-20 opacity-20">
        <div className="w-12 h-12 border-4 border-[#00A991] rounded-lg rotate-12"></div>
      </div>
      <div className="absolute bottom-20 end-20 opacity-20">
        <div className="w-16 h-16 bg-[#00A991] rounded-full"></div>
      </div>
    </section>
  );
};

export default BookingSteps;
