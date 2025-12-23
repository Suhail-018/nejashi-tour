
import React from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: 'Ahmed K.',
      role: 'Pilgrim',
      text: 'A life-changing experience. The coordination was flawless and the spiritual workshops were deeply moving.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
    },
    {
      name: 'Dr. Zaynab',
      role: 'Historian',
      text: 'Najashi Tour balanced logistical efficiency with profound storytelling. Visiting the First Hijra site with such expert guidance was unforgettable.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200'
    },
    {
      name: 'Omar S.',
      role: 'Attendee',
      text: 'The airport shuttle and hotel booking were so smooth. I could focus entirely on the spiritual journey.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
    }
  ];

  return (
    <section className="py-24 bg-[#f8fdfd]">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Voices from Al-Najashi</h2>
            <p className="text-gray-500">Discover how our travelers experienced the spiritual and cultural depth of our tours.</p>
          </div>
          <div className="flex gap-4">
            <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#00A991] hover:text-white transition-all text-gray-400">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button className="w-12 h-12 rounded-full bg-[#00A991] text-white flex items-center justify-center hover:bg-[#008f7a] transition-all">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className={`p-8 rounded-[40px] shadow-sm relative ${i === 1 ? 'bg-white shadow-xl scale-105 z-10 border-t-4 border-[#00A991]' : 'bg-gray-50'}`}>
              <div className="flex flex-col items-center mb-8">
                <div className="w-20 h-20 rounded-full overflow-hidden mb-4 ring-4 ring-teal-50">
                  <img src={r.image} alt={r.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-gray-800">{r.name} - {r.role}</h4>
              </div>
              
              <div className="relative">
                <Quote className="w-8 h-8 text-[#00A991] opacity-20 absolute -top-4 -left-2" />
                <p className="text-gray-600 italic text-center leading-relaxed">
                  "{r.text}"
                </p>
                <Quote className="w-8 h-8 text-[#00A991] opacity-20 absolute -bottom-4 -right-2 rotate-180" />
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center gap-2 mt-12">
          {[1,2,3,4,5].map(dot => (
            <div key={dot} className={`h-2 rounded-full transition-all ${dot === 1 ? 'w-8 bg-[#00A991]' : 'w-2 bg-gray-200'}`}></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
