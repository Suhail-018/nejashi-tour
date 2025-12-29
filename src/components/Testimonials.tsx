
'use client';

import React from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

const Testimonials: React.FC = () => {
  const t = useTranslations();

  const reviewsData = t.raw('testimonials.reviews') as Array<{ name: string, role: string, text: string }>;
  const reviews = reviewsData.map((r, i) => ({
    ...r,
    image: [
      '/images/photo_2025-12-24_12-41-18.jpg',
      '/images/photo_2025-12-24_12-41-20.jpg',
      '/images/photo_2025-12-24_12-41-22.jpg'
    ][i]
  }));

  return (
    <section className="py-24 bg-[#f8fdfd]">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">{t('testimonials.title')}</h2>
            <p className="text-gray-500">{t('testimonials.subtitle')}</p>
          </div>
          <div className="flex gap-4">
            <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#00A991] hover:text-white transition-all text-gray-400">
              <ChevronLeft className="w-6 h-6 rtl:rotate-180" />
            </button>
            <button className="w-12 h-12 rounded-full bg-[#00A991] text-white flex items-center justify-center hover:bg-[#008f7a] transition-all">
              <ChevronRight className="w-6 h-6 rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className={`p-8 rounded-[40px] shadow-sm relative ${i === 1 ? 'bg-white shadow-xl scale-105 z-10 border-t-4 border-[#00A991]' : 'bg-gray-50'}`}>
              <div className="flex flex-col items-center mb-8">
                <div className="w-20 h-20 rounded-full overflow-hidden mb-4 ring-4 ring-teal-50 relative">
                  <Image
                    src={r.image}
                    alt={r.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h4 className="font-bold text-gray-800">{r.name} - {r.role}</h4>
              </div>

              <div className="relative">
                <Quote className="w-8 h-8 text-[#00A991] opacity-20 absolute -top-4 -start-2" />
                <p className="text-gray-600 italic text-center leading-relaxed">
                  &quot;{r.text}&quot;
                </p>
                <Quote className="w-8 h-8 text-[#00A991] opacity-20 absolute -bottom-4 -end-2 rotate-180" />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-12">
          {[1, 2, 3, 4, 5].map(dot => (
            <div key={dot} className={`h-2 rounded-full transition-all ${dot === 1 ? 'w-8 bg-[#00A991]' : 'w-2 bg-gray-200'}`}></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
