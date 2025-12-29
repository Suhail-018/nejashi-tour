'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import Hero from './itinerary/Hero';
import { Clock, Users, BookOpen, Star, Sparkles, Award, MapPin, Coffee } from 'lucide-react';

const IconMap: { [key: string]: React.ElementType } = {
  BookOpen, Award, Star, Sparkles, Users, Coffee, MapPin,
};

const ItineraryClient: React.FC = () => {
  const t = useTranslations('itineraryPage');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const [activeDay, setActiveDay] = useState(0);

  // Fetch raw data for arrays
  const daysData = ['day1', 'day2', 'day3'].map((dayKey) => {
    const day = t.raw(`days.${dayKey}`);
    return {
      ...day,
      events: day.events.map((event: any) => ({
        ...event,
        // Ensure icon string matches key in IconMap
        icon: event.icon
      }))
    };
  });

  const sessionsData = ['session1', 'session2'].map((sessionKey, index) => {
    const session = t.raw(`sessions.${sessionKey}`);
    return {
      ...session,
      image: index === 0 ? "/images/iternary1.jpg" : "/images/iternary2.jpg",
      alt: session.title
    };
  });

  return (
    <>
      <Hero />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          {/* Section 1: Main Program */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-24 items-start">
            <motion.div
              initial={{ opacity: 0, x: isRtl ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="relative aspect-auto w-full rounded-[40px] shadow-2xl overflow-hidden group">
                <Image src="/images/iternaryprogram.jpg" alt={t('programTitle')} width={800} height={1131} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            </motion.div>
            <div className="lg:col-span-3" dir={isRtl ? "rtl" : "ltr"}>
              <h2 className="text-4xl lg:text-5xl font-bold text-text mb-8 border-b-4 border-primary pb-4">{t('programTitle')}</h2>
              
              {/* Day Tabs */}
              <div className="flex flex-wrap gap-3 mb-8">
                {daysData.map((dayData: any, index: number) => (
                  <button
                    key={index}
                    onClick={() => setActiveDay(index)}
                    className={`px-5 py-2 rounded-xl text-lg font-bold transition-all duration-300 border-2 ${
                      activeDay === index
                        ? 'bg-primary text-white border-primary shadow-lg'
                        : 'bg-white text-gray-500 border-gray-100 hover:border-primary/30 hover:bg-gray-50'
                    }`}
                  >
                    {dayData.day}
                  </button>
                ))}
              </div>

              <div className="min-h-[400px]">
                  <motion.div 
                    key={activeDay}
                    initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className={`p-8 bg-white rounded-3xl shadow-xl ${isRtl ? 'border-r-4' : 'border-l-4'} border-secondary`}
                  >
                    <h3 className="text-2xl font-bold text-primary mb-6">{daysData[activeDay].day}، {daysData[activeDay].date}</h3>
                    <div className="space-y-6">
                      {daysData[activeDay].events.map((event: any, eventIdx: number) => {
                        const IconComponent = IconMap[event.icon as keyof typeof IconMap];
                        return (
                          <div key={eventIdx} className="flex items-start gap-4 pb-4 border-b border-gray-100 last:border-b-0 last:pb-0">
                            <div className="mt-1 p-2 bg-gray-50 rounded-lg">{IconComponent && <IconComponent className="text-secondary w-6 h-6" />}</div>
                            <div>
                              <p className="font-bold text-text text-lg">{event.title}</p>
                              <p className="text-sm text-gray-500 font-medium">{event.speaker}</p>
                              <p className="text-xs text-primary font-bold mt-1 bg-primary/10 inline-block px-2 py-1 rounded">{event.time}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
              </div>
            </div>
          </div>

          {/* Section 2 & 3: Conference Sessions */}
          {sessionsData.map((session: any, index: number) => (
            <div key={index} className={`grid grid-cols-1 lg:grid-cols-5 gap-12 items-center ${index === 0 ? 'mb-24' : ''}`}>
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? (isRtl ? 50 : -50) : (isRtl ? -50 : 50) }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                viewport={{ once: true }}
                className={`lg:col-span-2 ${index % 2 === 0 ? 'lg:order-2' : ''}`}
              >
                <div className="relative aspect-auto w-full rounded-[40px] shadow-2xl overflow-hidden group">
                  <Image src={session.image} alt={session.alt} width={800} height={1131} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              </motion.div>
              <div className="lg:col-span-3" dir={isRtl ? "rtl" : "ltr"}>
                <h2 className="text-4xl lg:text-5xl font-bold text-text mb-4 border-b-4 border-primary pb-4">{session.title}</h2>
                <p className="text-lg text-gray-500 mb-2 font-semibold">{session.presenterLabel}: {session.presenter}</p>
                <p className="text-lg text-primary font-bold mb-8">{session.time}</p>
                <div className="space-y-6">
                  {session.papers.map((paper: any, paperIdx: number) => (
                     <motion.div 
                      key={paperIdx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: paperIdx * 0.15 }}
                      viewport={{ once: true }}
                      className={`p-5 bg-white rounded-xl shadow-md ${isRtl ? 'border-r-4' : 'border-l-4'} border-secondary`}
                     >
                       <h4 className="text-xl font-bold text-text mb-2">{paper.title}</h4>
                       <p className="text-md text-gray-600 font-medium">{paper.speakers}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default ItineraryClient;