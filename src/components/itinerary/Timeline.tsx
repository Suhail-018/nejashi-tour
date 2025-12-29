'use client';

import React, { useState, useRef } from 'react';
import { Clock } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  MapPin,
  BookOpen,
  Coffee,
  Star,
  Sparkles,
  User,
  Award,
} from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  MapPin: <MapPin />,
  BookOpen: <BookOpen />,
  Coffee: <Coffee />,
  Star: <Star />,
  Sparkles: <Sparkles />,
  User: <User />,
  Award: <Award />,
};

const Timeline = () => {
  const t = useTranslations();
  const [activeDay, setActiveDay] = useState(1);
  const daysData = t.raw('itinerary.events') as Array<any>;
  const timelineRef = useRef<HTMLDivElement>(null);

  const days = daysData.map((day) => ({
    ...day,
    events: day.items.map((event: any) => ({
      ...event,
      icon: iconMap[event.icon as keyof typeof iconMap] || <MapPin />,
    })),
  }));

  const handleDayClick = (dayId: number) => {
    setActiveDay(dayId);
    const dayElement = document.getElementById(`day-${dayId}`);
    if (dayElement && timelineRef.current) {
      timelineRef.current.scrollTo({
        left: dayElement.offsetLeft - timelineRef.current.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="lg:col-span-2">
      <div className="flex gap-4 mb-10 overflow-x-auto pb-2 scrollbar-hide">
        {days.map((day) => (
          <button
            key={day.id}
            onClick={() => handleDayClick(day.id)}
            className={`px-8 py-3 rounded-2xl font-bold transition-all whitespace-nowrap ${
              activeDay === day.id
                ? 'bg-primary text-white shadow-lg shadow-primary/20'
                : 'bg-accent text-text hover:bg-primary/20'
            }`}
          >
            {t('itinerary.dayButton')} {day.id}
          </button>
        ))}
      </div>

      <div
        ref={timelineRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
      >
        {days.map((day) => (
          <div
            key={day.id}
            id={`day-${day.id}`}
            className="flex-shrink-0 w-full snap-center"
          >
            <div className="relative">
              <div className="hidden md:block border-t-2 border-gray-200 absolute w-full top-1/2"></div>
              <div className="flex justify-between">
                {day.events.map((event: any, idx: number) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className={`w-full md:w-1/2 p-4 relative ${
                      idx % 2 === 0 ? 'md:self-start' : 'md:self-end'
                    }`}
                  >
                    <div
                      className={`md:absolute md:transform ${
                        idx % 2 === 0
                          ? 'md:-translate-y-1/2 md:top-1/2 md:right-0'
                          : 'md:-translate-y-1/2 md:top-1/2 md:left-0'
                      }`}
                    >
                      <div className="hidden md:block w-4 h-4 bg-primary rounded-full"></div>
                    </div>
                    <div
                      className={`bg-background rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 ${
                        idx % 2 === 0 ? 'md:text-right' : 'md:text-left'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-primary">{event.icon}</span>
                        <h4 className="text-lg font-bold text-text">
                          {event.title}
                        </h4>
                      </div>
                      <div className="flex items-center gap-1.5 text-primary text-sm font-bold bg-primary/10 px-3 py-1 rounded-full w-fit">
                        <Clock className="w-4 h-4" /> {event.time}
                      </div>
                      <p className="text-gray-500 leading-relaxed mt-2">
                        {event.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
