
import React from 'react';
import { Plane, Bus, Globe, Map, Info, ArrowRight, ShieldCheck, Clock } from 'lucide-react';

interface LogisticsPageProps {
  onRegister: () => void;
}

const LogisticsPage: React.FC<LogisticsPageProps> = ({ onRegister }) => {
  const shuttleWindows = [
    { window: "Morning Slot", time: "08:00 AM - 10:00 AM", status: "Active" },
    { window: "Afternoon Slot", time: "01:00 PM - 03:00 PM", status: "Active" },
    { window: "Evening Slot", time: "05:00 PM - 07:00 PM", status: "Limited" },
  ];

  return (
    <div className="container mx-auto px-6 py-8 md:py-16 animate-fadeIn">
      {/* Hero Header */}
      <div className="bg-[#00A991] rounded-[40px] p-8 md:p-16 text-white mb-16 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Travel Coordination Hub</h1>
          <p className="text-lg opacity-90 mb-8 leading-relaxed">
            From the moment you touch down at Alula Aba Nega Airport, our logistics team ensures your journey to the sacred site of Al-Najashi is seamless and safe.
          </p>
          <button 
            onClick={onRegister}
            className="bg-white text-[#00A991] px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-teal-50 transition-all shadow-xl"
          >
            Update Your Flight Info <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        <Plane className="absolute top-[-20px] right-[-20px] w-64 h-64 text-white opacity-10 -rotate-12" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Airport & Shuttle */}
        <div className="lg:col-span-2 space-y-12">
          {/* Section 1: Airport Pickup */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center">
                <Bus className="text-[#00A991] w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Airport Pickup Service</h2>
            </div>
            <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
              <p className="text-gray-600 mb-8">
                Our "Najashi Express" shuttles run dedicated routes between Mekelle Airport and our partner hotels throughout the first day of the tour.
              </p>
              <div className="space-y-4">
                {shuttleWindows.map((slot, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-teal-100 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-[#00A991]"></div>
                      <div>
                        <h4 className="font-bold text-gray-800">{slot.window}</h4>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium mt-0.5">
                          <Clock className="w-3 h-3" /> {slot.time}
                        </div>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${slot.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                      {slot.status}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex items-start gap-3 bg-teal-50 p-4 rounded-2xl text-sm text-[#00695c]">
                <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <p><strong>Note:</strong> Look for our team members wearing teal vests and holding "Najashi Tour" signage at the arrivals terminal exit.</p>
              </div>
            </div>
          </section>

          {/* Section 2: Local Movement */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center">
                <Map className="text-[#00A991] w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Local Transportation</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-100 p-6 rounded-[32px] shadow-sm">
                <h4 className="font-bold text-gray-800 mb-2">Contract Taxis</h4>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">Blue and white taxis are the standard for city movement. Always agree on the fare before starting your journey.</p>
                <div className="text-[#00A991] text-xs font-bold uppercase tracking-widest">Est: 150-300 ETB</div>
              </div>
              <div className="bg-white border border-gray-100 p-6 rounded-[32px] shadow-sm">
                <h4 className="font-bold text-gray-800 mb-2">Najashi Tour Buses</h4>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">For the trip to the Mosque (Day 2), we provide air-conditioned private coaches for all registered attendees.</p>
                <div className="text-[#00A991] text-xs font-bold uppercase tracking-widest">Included in Package</div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Visa & Support */}
        <div className="space-y-8">
          {/* Visa Card */}
          <div className="bg-white border border-gray-100 rounded-[40px] p-8 shadow-sm">
            <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-6">
              <Globe className="text-[#00A991] w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Visa Information</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              International visitors require an E-Visa for entry. We recommend applying at least 10 days before departure.
            </p>
            <a 
              href="https://www.evisa.gov.et/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-3 bg-[#e0f2f1] text-[#00A991] rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#b2dfdb] transition-all"
            >
              Official E-Visa Portal <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Health & Entry */}
          <div className="bg-[#f0f9fa] rounded-[40px] p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <ShieldCheck className="text-[#00A991] w-5 h-5" />
              Safety Protocols
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00A991] mt-1.5 flex-shrink-0"></div>
                <p className="text-xs text-gray-600 font-medium">Verified professional drivers with background checks.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00A991] mt-1.5 flex-shrink-0"></div>
                <p className="text-xs text-gray-600 font-medium">GPS tracked tour buses for Day 2 excursions.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00A991] mt-1.5 flex-shrink-0"></div>
                <p className="text-xs text-gray-600 font-medium">On-board first aid kits and emergency bottled water.</p>
              </li>
            </ul>
          </div>

          {/* Contact Logistics Support */}
          <div className="text-center p-6 border-2 border-dashed border-gray-200 rounded-[32px]">
            <p className="text-xs text-gray-400 font-medium mb-4">Flight delayed or changed?</p>
            <button className="text-[#00A991] font-bold text-sm hover:underline">
              Call Logistics Support: +251 91 123 4567
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.6s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default LogisticsPage;
