'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { ArrowRight } from 'lucide-react';

const Swiper = dynamic(
  () => import('swiper/react').then((mod) => mod.Swiper),
  { ssr: false, loading: () => <p>Loading...</p> }
);
const SwiperSlide = dynamic(
  () => import('swiper/react').then((mod) => mod.SwiperSlide),
  { ssr: false }
);

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation } from 'swiper/modules';

const FeaturedEvents = () => {
  const t = useTranslations();
  const events = [
    {
      id: 'program',
      image: '/images/iternaryprogram.jpg',
    },
    {
      id: 'session1',
      image: '/images/iternary1.jpg',
    },
    {
      id: 'session2',
      image: '/images/iternary2.jpg',
    },
  ];

  return (
    <>
      {/* Featured Events Section - Full Viewport Sticky Scroll */}
      <div className="relative hidden md:block bg-background">
        {events.map((event, index) => (
          <div
            key={index}
            className="h-screen sticky top-0 bg-background flex items-center justify-center overflow-hidden border-t border-gray-200"
          >
            <div className="container mx-auto px-6">
              <div className="flex flex-col lg:flex-row items-center gap-16">
                {/* Left: Image (Poster Style from About Page) */}
                <div className="lg:w-1/2 w-full flex justify-center lg:justify-end">
                  <div className="relative aspect-[4/5] w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden group">
                    <Image
                      src={event.image}
                      alt={t(`event.featured.${event.id}.title`)}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                </div>

                {/* Right: Content (Typography from About Page) */}
                <div className="lg:w-1/2 w-full">
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    viewport={{ once: false, amount: 0.5 }}
                  >
                    <span className="font-bold text-primary uppercase tracking-widest block mb-2">
                      {t(`event.featured.${event.id}.category`)}
                    </span>

                    <h2 className="text-4xl lg:text-5xl font-bold text-text my-4 leading-tight">
                      {t(`event.featured.${event.id}.title`)}
                    </h2>

                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                      {t(`event.featured.${event.id}.desc`)}
                    </p>

                    <div className="border-s-4 border-primary ps-6">
                      <p className="text-text italic text-xl font-medium">
                        &quot;{t(`event.featured.${event.id}.quote`)}&quot;
                      </p>
                    </div>
                    <button className="mt-8 bg-primary text-white font-bold py-3 px-8 rounded-full flex items-center gap-2 hover:bg-secondary transition-colors">
                      {t('map.viewDetails')}
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Carousel */}
      <div className="md:hidden mb-24">
        <Swiper
          modules={[Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          className="mySwiper"
        >
          {events.map((event) => (
            <SwiperSlide key={event.id}>
              <div className="bg-background rounded-[30px] overflow-hidden shadow-lg border border-gray-200">
                <div className="relative h-64">
                  <Image
                    src={event.image}
                    alt={event.id}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-text mb-4">
                    {t(`event.featured.${event.id}.title`)}
                  </h3>
                  <p className="text-gray-600">
                    {t(`event.featured.${event.id}.desc`)}
                  </p>
                  <button className="mt-6 bg-primary text-white font-bold py-3 px-6 rounded-full flex items-center gap-2 hover:bg-secondary transition-colors">
                    {t('map.viewDetails')}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default FeaturedEvents;
