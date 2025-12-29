'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

interface GalleryItem {
  type: 'image' | 'video' | 'youtube';
  src: string;
  poster?: string;
}

// All 24 unique images + 1 video
const galleryItems: GalleryItem[] = [
  { type: 'image', src: '/images/photo_2025-12-24_12-40-51.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-01.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-04.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-09.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-11.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-18.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-20.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-22.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-25.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-34.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-35.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-37.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-38.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-40.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-41.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-43.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-44.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-46.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-47.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-48.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-49.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-52.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-53.jpg' },
  { type: 'image', src: '/images/photo_2025-12-24_12-41-54.jpg' },
];

const HeritageGallery: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const t = useTranslations();

  // Disable scroll when modal is open
  useEffect(() => {
    if (selectedId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedId]);

  // Duplicate items for infinite scroll
  const items = [...galleryItems, ...galleryItems];

  return (
    <section className="py-24 bg-[#f8fdfd] relative overflow-hidden" id="gallery">
      <div className="container mx-auto px-6 mb-12">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold font-arabic mb-4 text-gray-800" 
            dir="rtl"
          >
            معرض التراث
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl md:text-3xl font-bold text-gray-700 mb-6"
          >
            Heritage Gallery
          </motion.h3>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-1.5 bg-primary mx-auto rounded-full"
          />
        </div>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative w-full">
        <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-[#f8fdfd] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-[#f8fdfd] to-transparent z-10 pointer-events-none" />
        
        <motion.div 
          className="flex gap-8 w-max"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 60, // Slow scroll
          }}
          whileHover={{ animationPlayState: "paused" }}
        >
          {items.map((item, i) => (
            <motion.div
              key={i}
              className="relative w-75 h-112.5 shrink-0 rounded-4xl overflow-hidden cursor-pointer group"
              whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
              transition={{ duration: 0.4 }}
              onClick={() => setSelectedId(String(i % galleryItems.length))}
            >
              <Image
                src={item.src}
                alt="Gallery Image"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
              
              {(item.type === 'video' || item.type === 'youtube') && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-white fill-current" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4"
            onClick={() => setSelectedId(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedId(null)}
            >
              <X className="w-10 h-10" />
            </button>

            <motion.div
              layoutId={`card-${selectedId}`}
              className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {galleryItems[Number(selectedId)].type === 'video' ? (
                <video 
                  src={galleryItems[Number(selectedId)].src}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                />
              ) : galleryItems[Number(selectedId)].type === 'youtube' ? (
                <iframe
                  src={`${galleryItems[Number(selectedId)].src}?autoplay=1`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <Image
                  src={galleryItems[Number(selectedId)].src}
                  alt="Gallery Fullscreen"
                  fill
                  className="object-contain"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HeritageGallery;