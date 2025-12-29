'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { motion } from 'framer-motion';

const StatsSection: React.FC = () => {
  const t = useTranslations();

  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-8 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full"
          >
            <div className="relative aspect-4/5 w-full max-w-md mx-auto rounded-[40px] shadow-2xl overflow-hidden group bg-gray-100">
              <Image
                src="/images/whywevisitnejashi.jpg"
                alt={t('about.why_visit.title')}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-teal-900/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </motion.div>
          <div className="lg:w-1/2 w-full">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center lg:text-start mb-12"
            >
              <h2 className="text-4xl md:text-6xl font-extrabold text-gray-800 drop-shadow-sm inline-block border-b-8 border-teal-500 pb-4">
                  {t('about.why_visit.title')}
              </h2>
            </motion.div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
               {[1, 2, 3, 4].map((num) => (
                 <motion.div 
                   key={num}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: num * 0.1 }}
                   className="flex flex-col items-center text-center lg:items-start lg:text-start group"
                 >
                    <div className={`w-14 h-14 rounded-full border-4 flex items-center justify-center text-xl font-bold mb-5 bg-white shadow-xl group-hover:scale-110 transition-transform ${
                      num === 1 ? 'border-teal-600 text-teal-800' : 
                      num === 2 ? 'border-yellow-500 text-yellow-700' : 
                      num === 3 ? 'border-indigo-500 text-indigo-700' : 'border-gray-600 text-gray-800'
                    }`}>
                        {num}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{(t.raw(`about.why_visit.point${num}`) as any).title}</h3>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        {(t.raw(`about.why_visit.point${num}`) as any).desc}
                    </p>
                 </motion.div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;