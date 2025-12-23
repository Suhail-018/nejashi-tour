
import React, { useEffect, useState } from 'react';
import { Search, MapPin, Calendar, Users, ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onRegister?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onRegister }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-[95vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.4}px)` }}
      >
        <div className="w-full h-full relative">
          <img 
            src="https://images.unsplash.com/photo-1590076214667-c0f3531682b8?auto=format&fit=crop&q=80&w=2000" 
            alt="The Path to Al-Najashi Mosque" 
            className="w-full h-full object-cover object-center scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80"></div>
        </div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        <div className="absolute top-[20%] left-[10%] animate-float opacity-20">
          <Sparkles className="text-white w-12 h-12" />
        </div>
        <div className="absolute bottom-[30%] right-[15%] animate-float-slow opacity-20">
          <Sparkles className="text-white w-8 h-8" />
        </div>
        {/* Subtle Calligraphy Graphic (Symbolic) */}
        <div className="absolute top-[15%] right-[5%] text-white/5 text-9xl font-arabic rotate-12 select-none">
          نجاشي
        </div>
      </div>
      
      {/* Content Layer */}
      <div className="relative z-20 container mx-auto px-6 text-center text-white flex flex-col items-center pt-10">
        
        <div className="mb-10 group cursor-default">
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-4 drop-shadow-2xl animate-titleReveal">
            The Gateway to <span className="text-[#00A991]">Al-Najashi</span>
          </h1>
          <h2 className="text-5xl md:text-8xl font-bold font-arabic drop-shadow-2xl animate-titleReveal delay-200" dir="rtl">
            بوابة النجاشي
          </h2>
        </div>

        <div className="max-w-4xl mx-auto mb-16 space-y-4 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          <p className="text-xl md:text-2xl font-medium opacity-90 leading-relaxed drop-shadow-lg">
            Experience the historical importance of the First Hijra through spiritual growth, cultural discovery, and community.
          </p>
          <p className="text-xl md:text-2xl font-medium font-arabic opacity-90 leading-relaxed drop-shadow-lg" dir="rtl">
            استمتع بالأهمية التاريخية للهجرة الأولى من خلال النمو الروحي والاكتشاف الثقافي والترابط المجتمعي.
          </p>
        </div>
        
        {/* Booking Journey Bar */}
        <div className="w-full max-w-5xl bg-white/10 backdrop-blur-xl rounded-[40px] p-4 flex flex-col md:flex-row items-center shadow-[0_30px_100px_rgba(0,0,0,0.5)] border border-white/20 animate-slideUp">
          <div className="flex-1 w-full bg-white/90 backdrop-blur-md rounded-[32px] md:rounded-full flex flex-col md:flex-row p-1.5 items-center">
            
            <div className="flex-1 flex items-center gap-4 px-6 py-4 border-b md:border-b-0 md:border-r border-gray-100 w-full hover:bg-teal-50/50 rounded-t-3xl md:rounded-l-full transition-colors cursor-pointer group">
              <MapPin className="text-[#00A991] w-6 h-6 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Location</p>
                <input type="text" value="Mekelle, Ethiopia" readOnly className="text-sm font-bold text-gray-800 bg-transparent outline-none w-full" />
              </div>
            </div>
            
            <div className="flex-1 flex items-center gap-4 px-6 py-4 border-b md:border-b-0 md:border-r border-gray-100 w-full hover:bg-teal-50/50 transition-colors cursor-pointer group">
              <Calendar className="text-[#00A991] w-6 h-6 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Tour Date</p>
                <input type="text" placeholder="Select Date" className="text-sm font-bold text-gray-800 bg-transparent outline-none w-full placeholder-gray-400" />
              </div>
            </div>
            
            <div className="flex-1 flex items-center gap-4 px-6 py-4 w-full hover:bg-teal-50/50 transition-colors cursor-pointer group rounded-b-3xl md:rounded-r-none">
              <Users className="text-[#00A991] w-6 h-6 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Attendance</p>
                <select className="text-sm font-bold text-gray-800 bg-transparent outline-none w-full cursor-pointer appearance-none">
                  <option>Single Traveler</option>
                  <option>Family / Group</option>
                </select>
              </div>
            </div>
            
            <button 
              onClick={onRegister}
              className="bg-[#00A991] hover:bg-[#008f7a] text-white px-10 py-5 rounded-full flex items-center gap-3 transition-all w-full md:w-auto mt-2 md:mt-0 active:scale-95 shadow-lg group hover:px-12"
            >
              <span className="font-extrabold text-base tracking-tight whitespace-nowrap">Book Journey</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes titleReveal {
          from { opacity: 0; transform: translateY(30px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-slow { animation: float 8s ease-in-out infinite; }
        .animate-titleReveal { animation: titleReveal 1s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .delay-200 { animation-delay: 0.2s; }
      `}</style>
    </section>
  );
};

export default Hero;
