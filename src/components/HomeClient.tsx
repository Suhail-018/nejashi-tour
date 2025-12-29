'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import Hero from './Hero';
import StatsSection from './StatsSection';
import Destinations from './Destinations';
import Services from './Services';
import BookingSteps from './BookingSteps';
import GuidanceSection from './GuidanceSection';
import Testimonials from './Testimonials';
import Faq from './Faq';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const HomeClient: React.FC = () => {
  return (
    <div className="animate-pageIn">
      <Hero />
      
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="bg-[#f0f9fa] py-24"
      >
        <div className="container mx-auto px-4">
          <StatsSection />
        </div>
      </motion.section>
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <Destinations />
      </motion.div>
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <Services />
      </motion.div>
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <BookingSteps />
      </motion.div>
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <GuidanceSection />
      </motion.div>
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <Testimonials />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <Faq />
      </motion.div>
    </div>
  );
};

export default HomeClient;
