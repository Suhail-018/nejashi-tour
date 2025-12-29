'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from '../i18n/navigation';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, ArrowRight, Sparkles, Mouse } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import Image from 'next/image';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const router = useRouter();
  const t = useTranslations();
  const locale = useLocale();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-[95vh] md:h-[95vh] flex flex-col items-center justify-center py-20 md:py-0 overflow-hidden">
      {/* Background Image Wrapper with Parallax */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full relative"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        >
          <Image
            src="/nejashiherosection.jpg"
            alt="The Path to Al-Najashi Mosque"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80"></div>
        </div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute top-[20%] left-[10%] opacity-20">
          <Sparkles className="text-white w-12 h-12" />
        </div>
        <div className="absolute bottom-[30%] right-[15%] opacity-20">
          <Sparkles className="text-white w-8 h-8" />
        </div>
        <div className="absolute top-[15%] right-[5%] text-white/5 text-7xl md:text-9xl font-arabic rotate-12 select-none">
          نجاشي
        </div>
      </div>

      {/* Content Layer */}
      <div className="relative z-20 container mx-auto px-6 text-center text-white flex flex-col items-center">

        <div className="mb-8 md:mb-10 group cursor-default">
          <h1 className="text-4xl md:text-8xl font-bold tracking-tight mb-4 drop-shadow-2xl font-serif">
            Najashi Tour <span className="text-primary">- The Gateway to Al-Najashi</span>
          </h1>
          {locale === 'en' && (
            <h2 className="text-4xl md:text-8xl font-bold font-arabic drop-shadow-2xl" dir="rtl">
              بوابة النجاشي
            </h2>
          )}
        </div>

        <div className="max-w-4xl mx-auto mb-12 md:mb-16 space-y-4">
          <p className="text-lg md:text-2xl font-medium opacity-90 leading-relaxed drop-shadow-lg">
            {t('hero.subtitle')}
          </p>
        </div>

        {/* Booking Journey Bar - Optimized for Mobile Spacing */}
        <div className="w-full max-w-5xl bg-white/10 backdrop-blur-xl rounded-[32px] md:rounded-[40px] p-3 md:p-4 flex flex-col md:flex-row items-center shadow-[0_30px_100px_rgba(0,0,0,0.5)] border border-white/20">
          <div className="flex-1 w-full bg-white/95 backdrop-blur-md rounded-[24px] md:rounded-full flex flex-col md:flex-row p-1.5 items-center">

            <div className="flex-1 flex items-center gap-4 px-6 py-3 md:py-4 border-b md:border-b-0 md:border-e border-gray-100 w-full hover:bg-teal-50/50 rounded-t-2xl md:rounded-s-full transition-colors cursor-pointer group">
              <MapPin className="text-primary w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
              <div className="text-start">
                <p className="text-[9px] md:text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t('hero.location')}</p>
                <p className="text-xs md:text-sm font-bold text-gray-800">Mekelle, Ethiopia</p>
              </div>
            </div>

            <div className="flex-1 flex items-center gap-4 px-6 py-3 md:py-4 border-b md:border-b-0 md:border-e border-gray-100 w-full hover:bg-teal-50/50 transition-colors cursor-pointer group">
              <Calendar className="text-primary w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
              <div className="text-start">
                <p className="text-[9px] md:text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t('hero.tourDate')}</p>
                <p className="text-xs md:text-sm font-bold text-gray-400">Select Date</p>
              </div>
            </div>

            <div className="flex-1 flex items-center gap-4 px-6 py-3 md:py-4 w-full hover:bg-teal-50/50 transition-colors cursor-pointer group rounded-b-2xl md:rounded-e-none">
              <Users className="text-primary w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
              <div className="text-start">
                <p className="text-[9px] md:text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t('hero.attendance')}</p>
                <p className="text-xs md:text-sm font-bold text-gray-800">Single Traveler</p>
              </div>
            </div>

            <button
              onClick={() => router.push('/registration')}
              className="bg-primary hover:bg-secondary text-white px-8 py-4 md:px-10 md:py-5 rounded-[20px] md:rounded-full flex items-center justify-center gap-3 transition-all w-full md:w-auto mt-2 md:mt-0 active:scale-95 shadow-lg group"
            >
              <span className="font-extrabold text-sm md:text-base tracking-tight whitespace-nowrap">{t('hero.bookBtn')}</span>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180 transition-transform" />
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <span className="text-xs uppercase tracking-widest opacity-70">Scroll</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-1 h-2 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;