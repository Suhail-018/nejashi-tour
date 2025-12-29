'use client';

import React, { useRef } from 'react';
import { Mail, Phone, MapPin, Send, Globe, Users, Heart, Target, Check, Star } from 'lucide-react';
import HeritageGallery from './HeritageGallery';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const AboutClient: React.FC = () => {
  const t = useTranslations();
  const organizer = t('event.registration_info.organizer');
  const contactNumber = t('event.registration_info.contact_number');

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <div className="relative">
      {/* Static Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      <div className="animate-pageIn overflow-hidden">
        {/* New Hero Section */}
        <section ref={heroRef} className="relative h-[85vh] min-h-[600px] flex items-center justify-center text-white overflow-hidden bg-black">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 z-0">
            <Image
              src="/images/eventheader.jpg"
              alt={t('event.title')}
              fill
              className="object-cover object-center"
              priority
            />
          </motion.div>
        </section>

        {/* Why We Visit Al-Najashi Section */}
        <section className="py-32 bg-white relative">
          <div className="container mx-auto px-8 md:px-12">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:w-1/2 w-full"
              >
                <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-[40px] shadow-2xl overflow-hidden group bg-gray-100">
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

        {/* About the King Section */}
        <section className="py-32 bg-gray-50 relative overflow-hidden">
          <div className="container mx-auto px-8 md:px-12">
            <div className="flex flex-col lg:flex-row items-center gap-20">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="lg:w-1/2 w-full"
              >
                <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-[40px] shadow-2xl overflow-hidden shadow-teal-900/20 bg-white">
                  <Image
                    src="/images/photo_2025-12-24_12-41-34.jpg"
                    alt={t('about.hero.highlight')}
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>
              <div className="lg:w-1/2 w-full">
                  <motion.span 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="font-bold text-teal-600 uppercase tracking-[0.4em] text-sm mb-4 block"
                  >
                    {t('about.hero.highlight')}
                  </motion.span>
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl font-extrabold text-gray-800 my-6 leading-tight"
                  >
                    {t('about.legacy.subtitle')}
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-gray-600 mb-10 leading-relaxed"
                  >
                    {t('event.introduction.about')}
                  </motion.p>
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="border-s-8 border-teal-500 ps-8 py-4 bg-white/50 backdrop-blur-sm rounded-e-3xl shadow-sm"
                  >
                      <p className="text-gray-800 italic text-2xl font-medium">
                        &quot;{t('about.legacy.desc1')}&quot;
                      </p>
                  </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Al-Najashi Attribute 1 Section */}
        <section className="py-32 bg-white relative">
          <div className="container mx-auto px-8 md:px-12">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:w-1/2 w-full"
              >
                <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-[40px] shadow-2xl overflow-hidden group bg-gray-100">
                  <Image
                    src="/images/nejashi attribute1.jpg"
                    alt={t('about.attribute1.title')}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </motion.div>
              <div className="lg:w-1/2 w-full">
                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-4 text-teal-600 text-xl font-medium">{t('about.attribute1.bismillah')}</motion.div>
                  <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-bold text-teal-500 uppercase tracking-widest">{t('about.attribute1.anniversary')}</motion.span>
                  <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-4xl md:text-5xl font-bold text-gray-800 my-6 leading-tight">
                    {t('about.attribute1.title')}
                  </motion.h2>
                  <div className="space-y-6 text-lg text-gray-600 mb-8 leading-relaxed">
                      {[1, 2, 3, 4].map((num) => (
                        <motion.div 
                          key={num}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: num * 0.1 }}
                          className="flex items-start gap-4"
                        >
                            <Check className="w-6 h-6 text-teal-500 flex-shrink-0 mt-1" />
                            <span className="font-medium">{t(`about.attribute1.point${num}`)}</span>
                        </motion.div>
                      ))}
                  </div>
              </div>
            </div>
          </div>
        </section>

        {/* Al-Najashi Attribute 2 Section - Gray Background, Image Right */}
        <section className="py-32 bg-gray-50 relative overflow-hidden">
          <div className="container mx-auto px-8 md:px-12">
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:w-1/2 w-full"
              >
                <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-[40px] shadow-2xl overflow-hidden group bg-white">
                  <Image
                    src="/images/nejashiattr2.jpg"
                    alt={t('about.attribute2.king_name')}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </motion.div>
              <div className="lg:w-1/2 w-full text-center lg:text-start">
                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-bold text-3xl mb-6 text-gray-800">{t('about.attribute2.hadith_intro')}</motion.div>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative p-8 mb-10 border-y-2 border-teal-500 bg-white shadow-lg rounded-3xl"
                  >
                       <p className="text-2xl md:text-4xl font-serif italic text-teal-800 leading-relaxed">
                          {t('about.attribute2.hadith_quote')}
                       </p>
                  </motion.div>
                  
                  <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xl text-gray-600 mb-6 leading-relaxed">
                      {t('about.attribute2.migration_desc')}
                  </motion.p>
                  
                  <motion.h3 initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="text-3xl font-extrabold text-yellow-600 mb-6 drop-shadow-sm">
                      {t('about.attribute2.king_name')}
                  </motion.h3>
                  
                  <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xl text-gray-600 font-medium leading-relaxed">
                      {t('about.attribute2.legacy_desc')}
                  </motion.p>
              </div>
            </div>
          </div>
        </section>

        {/* Al-Najashi Attribute 3 Section - White Background, Image Left */}
        <section className="py-32 bg-white relative">
          <div className="container mx-auto px-8 md:px-12">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:w-1/2 w-full"
              >
                <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-[40px] shadow-2xl overflow-hidden group bg-gray-100">
                  <Image
                    src="/images/nejashiatrr3.jpg"
                    alt={t('about.attribute3.title')}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </motion.div>
              <div className="lg:w-1/2 w-full text-center lg:text-start">
                  <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-5xl font-extrabold text-gray-800 mb-10 leading-tight">
                    {t('about.attribute3.title')}
                  </motion.h2>
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-gray-50 p-10 rounded-[40px] border-s-8 border-teal-500 shadow-xl shadow-teal-900/5"
                  >
                      <p className="text-2xl md:text-4xl font-serif text-gray-700 leading-loose">
                        &quot;{t('about.attribute3.desc')}&quot;
                      </p>
                  </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Figures Section Header */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-8 md:px-12 text-center">
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative w-full max-w-5xl mx-auto h-[300px] md:h-[400px] mb-12 rounded-[50px] overflow-hidden shadow-2xl"
              >
                  <Image
                    src="/images/figurestit.jpg"
                    alt="Figures Header"
                    fill
                    className="object-cover transition-transform duration-1000 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 flex items-end justify-center pb-12">
                     <div className="text-white px-6">
                        <h2 className="text-4xl md:text-6xl font-bold mb-4">{t('about.figures_section.title')}</h2>
                        <p className="text-lg md:text-2xl text-teal-200 max-w-2xl mx-auto font-medium">{t('about.figures_section.subtitle')}</p>
                     </div>
                  </div>
              </motion.div>
          </div>
        </section>

        {/* Figures Loop */}
        {[
          { id: 1, img: "/images/figuers1.jpg", bg: "bg-white", rev: false },
          { id: 2, img: "/images/figure1.jpg", bg: "bg-gray-50", rev: true },
          { id: 3, img: "/images/figure2.jpg", bg: "bg-white", rev: false },
          { id: 4, img: "/images/figure3.jpg", bg: "bg-gray-50", rev: true },
          { id: 5, img: "/images/figuretit1.jpg", bg: "bg-white", rev: false },
          { id: 6, img: "/images/nejashiatrr3.jpg", bg: "bg-gray-50", rev: true }, 
        ].map((figure) => (
          <section key={figure.id} className={`py-32 ${figure.bg} relative overflow-hidden`}>
            <div className="container mx-auto px-8 md:px-12">
              <div className={`flex flex-col ${figure.rev ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-20`}>
                <motion.div 
                  initial={{ opacity: 0, x: figure.rev ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="lg:w-1/2 w-full"
                >
                   <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-[40px] shadow-2xl overflow-hidden group bg-white/50">
                    <Image
                      src={figure.img}
                      alt={(t.raw(`about.figures_section.figures.figure${figure.id}`) as any).name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-teal-900/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: figure.rev ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="lg:w-1/2 w-full"
                >
                   <h3 className="text-4xl font-extrabold text-teal-900 mb-8 tracking-tight">{(t.raw(`about.figures_section.figures.figure${figure.id}`) as any).name}</h3>
                   <div className={`${figure.bg === 'bg-white' ? 'bg-gray-50' : 'bg-white'} p-10 rounded-[40px] border-s-8 border-teal-500 shadow-xl shadow-teal-900/5`}>
                     <p className="text-xl text-gray-700 leading-relaxed font-medium">
                       {(t.raw(`about.figures_section.figures.figure${figure.id}`) as any).desc}
                     </p>
                   </div>
                </motion.div>
              </div>
            </div>
          </section>
        ))}

        {/* Gallery Section */}
        <HeritageGallery />

        {/* Contact Section */}
        <section className="py-32 bg-gray-900 text-white" id="contact">
          <div className="container mx-auto px-8 md:px-12">
            <div className="flex flex-col lg:flex-row gap-20">
              <div className="lg:w-1/2">
                 <h2 className="text-5xl font-bold mb-8 text-teal-400">{t('about.contact.title')}</h2>
                 <p className="text-2xl text-gray-400 mb-12 leading-relaxed">{organizer}</p>
                 <div className="space-y-8">
                    <div className="flex items-center gap-6">
                       <div className="w-16 h-16 bg-teal-500/10 rounded-2xl flex items-center justify-center border border-teal-500/20">
                          <Phone className="w-8 h-8 text-teal-400" />
                       </div>
                       <div>
                          <p className="text-sm text-gray-500 uppercase font-bold tracking-widest mb-1">Call Us</p>
                          <p className="text-xl font-medium">{contactNumber}</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-6">
                       <div className="w-16 h-16 bg-teal-500/10 rounded-2xl flex items-center justify-center border border-teal-500/20">
                          <MapPin className="w-8 h-8 text-teal-400" />
                       </div>
                       <div>
                          <p className="text-sm text-gray-500 uppercase font-bold tracking-widest mb-1">Office</p>
                          <p className="text-xl font-medium">{t('about.contact.officeLoc')}</p>
                       </div>
                    </div>
                 </div>
              </div>
              <div className="lg:w-1/2">
                <div className="bg-white/5 backdrop-blur-xl rounded-[40px] p-10 border border-white/10 shadow-2xl">
                  <form className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">{t('about.contact.form.name')}</label>
                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-teal-500 outline-none text-white transition-all" placeholder={t('about.contact.form.placeholderName')} />
                      </div>
                      <div className="space-y-3">
                        <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">{t('about.contact.form.email')}</label>
                        <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-teal-500 outline-none text-white transition-all" placeholder={t('about.contact.form.placeholderEmail')} />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">{t('about.contact.form.subject')}</label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-teal-500 outline-none text-white transition-all" placeholder={t('about.contact.form.placeholderSubject')} />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">{t('about.contact.form.message')}</label>
                      <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-teal-500 outline-none resize-none text-white transition-all" placeholder={t('about.contact.form.placeholderMessage')}></textarea>
                    </div>
                    <button className="bg-teal-500 text-white w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-teal-400 transition-all shadow-xl shadow-teal-500/20 active:scale-95 group">
                      <span>{t('about.contact.form.send')}</span>
                      <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutClient;
