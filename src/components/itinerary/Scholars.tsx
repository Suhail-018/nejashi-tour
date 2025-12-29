'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { User } from 'lucide-react';

const Scholars = () => {
  const t = useTranslations();
  const scholars = (
    t.raw('event.scholars.countries') as Array<any>
  ).flatMap((country: any) =>
    country.list.map((name: string) => ({
      name,
      role: country.name,
    }))
  );

  return (
    <div className="space-y-12 lg:sticky lg:top-8 h-fit">
      {/* Creative Rotating Scholars Section */}
      <div className="bg-background rounded-[40px] p-8 shadow-xl border border-gray-200 relative overflow-hidden group">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/5 rounded-full -ml-12 -mb-12 blur-xl"></div>

        <div className="relative z-10 mb-6">
          <h3 className="text-2xl font-black text-text flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl text-primary">
              <User className="w-6 h-6" />
            </div>
            {t('event.scholars.title')}
          </h3>
          <p className="text-xs text-gray-500 font-bold uppercase tracking-widest ml-14 mt-1">
            Distinguished Guests
          </p>
        </div>

        {/* Infinite Scroll Container */}
        <div className="relative h-[400px] overflow-hidden mask-gradient-y">
          {/* Gradient Masks for smooth fade in/out */}
          <div className="absolute top-0 left-0 right-0 h-12 bg-linear-to-b from-background to-transparent z-20 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-linear-to-t from-background to-transparent z-20 pointer-events-none"></div>

          {/* Scrolling Content Wrapper */}
          <div className="animate-infinite-scroll hover:pause-animation space-y-6 py-4">
            {/* Original List + Duplicate for seamless loop */}
            {[...scholars, ...scholars].map((scholar, i) => (
              <div
                key={i}
                className="flex gap-4 items-center p-4 rounded-2xl hover:bg-accent transition-colors border border-transparent hover:border-gray-200 group/card"
              >
                <div className="w-14 h-14 relative rounded-full overflow-hidden bg-gray-200 shrink-0 ring-2 ring-white shadow-md group-hover/card:scale-110 transition-transform duration-300">
                  <Image
                    src={`/images/photo_2025-12-24_12-40-51.jpg`}
                    alt={scholar.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-text leading-tight text-lg group-hover/card:text-primary transition-colors">
                    {scholar.name}
                  </h4>
                  <p className="text-secondary text-xs font-bold uppercase tracking-wide mt-1">
                    {scholar.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Styles for Animation */}
        <style jsx>{`
          .mask-gradient-y {
            mask-image: linear-gradient(
              to bottom,
              transparent,
              black 10%,
              black 90%,
              transparent
            );
          }
          @keyframes infinite-scroll {
            0% {
              transform: translateY(0);
            }
            100% {
              transform: translateY(-50%);
            }
          }
          .animate-infinite-scroll {
            animation: infinite-scroll 40s linear infinite;
          }
          .hover\:pause-animation:hover {
            animation-play-state: paused;
          }
        `}</style>
      </div>
    </div>
  );
};

export default Scholars;
