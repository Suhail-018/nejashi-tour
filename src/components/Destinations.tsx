'use client';

import React from 'react';
import { Link } from '../i18n/navigation';
import { ArrowRight, Clock } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

const Destinations: React.FC = () => {
  const t = useTranslations();

  const itinerary = [
    { day: 'Day 1', title: t('itinerary.day1.title'), desc: t('itinerary.day1.desc'), image: '/images/eventheader.jpg' },
    { day: 'Day 2', title: t('itinerary.day2.title'), desc: t('itinerary.day2.desc'), image: '/images/photo_2025-12-24_12-41-01.jpg' },
    { day: 'Day 3', title: t('itinerary.day3.title'), desc: t('itinerary.day3.desc'), image: '/images/photo_2025-12-24_12-41-11.jpg' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">{t('itinerary.title')}</h2>
            <p className="text-gray-500">{t('itinerary.subtitle')}</p>
          </div>
          <Link
            href="/itinerary"
            className="flex items-center gap-2 text-[#00A991] font-semibold hover:gap-3 transition-all bg-[#e0f2f1] px-5 py-2.5 rounded-full"
          >
            <span>{t('itinerary.fullSchedule')}</span>
            <ArrowRight className="w-5 h-5 rtl:rotate-180" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[500px]">
          {itinerary.map((item, i) => (
            <Link
              href="/itinerary"
              key={i}
              className="relative group overflow-hidden rounded-[32px] cursor-pointer h-[400px] md:h-full block"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 start-6 end-6 text-white z-10">
                <span className="bg-[#00A991] px-3 py-1 rounded-full text-xs font-bold mb-3 inline-block">{item.day}</span>
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm opacity-80 line-clamp-2">{item.desc}</p>
                <div className="flex items-center gap-2 mt-4 text-xs font-semibold">
                  <Clock className="w-4 h-4" />
                  <span>{t('itinerary.fullDay')}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
