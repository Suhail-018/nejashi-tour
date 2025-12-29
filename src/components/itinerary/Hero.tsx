'use client';

import React, { useRef } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

const Hero = () => {
  const t = useTranslations();
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div
      ref={heroRef}
      className="relative h-screen min-h-[800px] w-full mb-16 overflow-hidden shadow-2xl"
    >
      {/* Background Image */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="/images/eventheader.jpg"
          alt="Journey Schedule"
          fill
          className="object-cover object-center brightness-[0.4]"
          priority
        />
      </motion.div>

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          style={{ y, opacity }}
          className="text-center text-white px-6"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-2xl">
            {t('itinerary.journeySchedule')}
          </h1>
          <p className="text-lg md:text-2xl max-w-3xl mx-auto italic">
            {t('itinerary.journeySubtitle')}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
