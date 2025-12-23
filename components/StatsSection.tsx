
import React, { useState, useEffect, useRef } from 'react';

const CountUp: React.FC<{ end: number, suffix?: string }> = ({ end, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasAnimated) {
        setHasAnimated(true);
        let start = 0;
        const duration = 2000;
        const startTime = performance.now();

        const animate = (currentTime: number) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const currentCount = Math.floor(progress * end);
          
          setCount(currentCount);

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };

        requestAnimationFrame(animate);
      }
    }, { threshold: 0.5 });

    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [end, hasAnimated]);

  return <span ref={elementRef}>{count}{suffix}</span>;
};

const StatsSection: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-16">
      <div className="lg:w-1/2 relative group">
        <div className="absolute -inset-4 bg-[#00A991]/10 rounded-[48px] blur-2xl group-hover:bg-[#00A991]/20 transition-all duration-500"></div>
        <img 
          src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=800" 
          alt="Al-Najashi Cultural Experience" 
          className="relative rounded-[40px] shadow-2xl w-full h-[450px] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        {/* Floating badge */}
        <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-xl animate-bounce-slow">
           <p className="text-[#00A991] font-bold text-center">
             <span className="block text-2xl">★ ★ ★ ★ ★</span>
             <span className="text-xs text-gray-500 uppercase tracking-widest">Guest Rated</span>
           </p>
        </div>
      </div>
      
      <div className="lg:w-1/2">
        <h2 className="text-4xl font-bold mb-6 text-gray-800 leading-tight">
          Bridging History <br/><span className="text-[#00A991]">& Spirituality</span>
        </h2>
        <p className="text-gray-600 mb-12 leading-relaxed text-lg">
          Najashi Tour facilitates a profound connection to the legacy of the First Hijra. We guide our guests through the sacred grounds of the Al-Najashi Mosque, ensuring a journey that honors the region's unique heritage.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-50 hover:shadow-xl hover:-translate-y-2 transition-all group">
            <div className="text-4xl font-bold text-[#00A991] mb-2 group-hover:scale-110 transition-transform origin-left">
              <CountUp end={1400} suffix="+" />
            </div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Years of History</p>
          </div>
          
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-50 hover:shadow-xl hover:-translate-y-2 transition-all group">
            <div className="text-4xl font-bold text-[#00A991] mb-2 group-hover:scale-110 transition-transform origin-left">
              <CountUp end={3} suffix=" Days" />
            </div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Intensive Program</p>
          </div>
          
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-50 hover:shadow-xl hover:-translate-y-2 transition-all group">
            <div className="text-4xl font-bold text-[#00A991] mb-2 group-hover:scale-110 transition-transform origin-left">
              <CountUp end={100} suffix="%" />
            </div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Peace of Mind</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default StatsSection;
