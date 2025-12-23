
import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';

interface DestinationsProps {
  onNavigate?: (view: 'home' | 'registration' | 'itinerary') => void;
}

const Destinations: React.FC<DestinationsProps> = ({ onNavigate }) => {
  const itinerary = [
    { day: 'Day 1', title: 'Arrival & Mekelle City', desc: 'Airport pickup, hotel check-in, and an evening cultural briefing.', image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=800' },
    { day: 'Day 2', title: 'Al-Najashi Visit & Main Event', desc: 'The spiritual core: Visiting the mosque, tombs, and participating in workshops.', image: 'https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&q=80&w=2000' },
    { day: 'Day 3', title: 'Reflection & Departure', desc: 'Closing ceremony, final spiritual reflections, and airport transfers.', image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">3-Day Interactive Itinerary</h2>
            <p className="text-gray-500">A structured journey designed for spiritual impact and logistical ease.</p>
          </div>
          <button 
            onClick={() => onNavigate && onNavigate('itinerary')}
            className="flex items-center gap-2 text-[#00A991] font-semibold hover:gap-3 transition-all bg-[#e0f2f1] px-5 py-2.5 rounded-full"
          >
            <span>Full Schedule</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[500px]">
          {itinerary.map((item, i) => (
            <div 
              key={i} 
              className="relative group overflow-hidden rounded-[32px] cursor-pointer h-[400px] md:h-full"
              onClick={() => onNavigate && onNavigate('itinerary')}
            >
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="bg-[#00A991] px-3 py-1 rounded-full text-xs font-bold mb-3 inline-block">{item.day}</span>
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm opacity-80 line-clamp-2">{item.desc}</p>
                <div className="flex items-center gap-2 mt-4 text-xs font-semibold">
                  <Clock className="w-4 h-4" />
                  <span>Full Day Program</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
